
import React from 'react';
import { Edit, Trash2, Calendar } from 'lucide-react';
import { 
  Card, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardContent 
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import Hexagram from '@/components/iching/Hexagram';
import { Reading } from '@/types/iching';
import { getHexagramById } from '@/utils/ichingData';

interface ReadingCardProps {
  reading: Reading;
  onEdit: (reading: Reading) => void;
  onDelete: (id: string) => void;
}

const ReadingCard = ({ reading, onEdit, onDelete }: ReadingCardProps) => {
  const hexagram = getHexagramById(reading.hexagram);
  if (!hexagram) return null;
  
  const transformedHexagram = reading.transformedHexagram 
    ? getHexagramById(reading.transformedHexagram) 
    : null;
    
  const formattedDate = new Date(reading.date).toLocaleDateString();
  
  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-serif line-clamp-2" title={reading.question}>
            {reading.question}
          </CardTitle>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <span className="sr-only">Open menu</span>
                <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-4 w-4">
                  <path d="M3.625 7.5C3.625 8.12132 3.12132 8.625 2.5 8.625C1.87868 8.625 1.375 8.12132 1.375 7.5C1.375 6.87868 1.87868 6.375 2.5 6.375C3.12132 6.375 3.625 6.87868 3.625 7.5ZM8.625 7.5C8.625 8.12132 8.12132 8.625 7.5 8.625C6.87868 8.625 6.375 8.12132 6.375 7.5C6.375 6.87868 6.87868 6.375 7.5 6.375C8.12132 6.375 8.625 6.87868 8.625 7.5ZM13.625 7.5C13.625 8.12132 13.1213 8.625 12.5 8.625C11.8787 8.625 11.375 8.12132 11.375 7.5C11.375 6.87868 11.8787 6.375 12.5 6.375C13.1213 6.375 13.625 6.87868 13.625 7.5Z" fill="currentColor" fillRule="evenodd" clipRule="evenodd"></path>
                </svg>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(reading)}>
                <Edit size={16} className="mr-2" />
                Edit Notes
              </DropdownMenuItem>
              <DropdownMenuItem 
                onClick={() => onDelete(reading.id)} 
                className="text-destructive focus:bg-destructive focus:text-destructive-foreground"
              >
                <Trash2 size={16} className="mr-2" />
                Delete Reading
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <CardDescription className="flex items-center text-xs">
          <Calendar size={12} className="mr-1" />
          {formattedDate}
        </CardDescription>
      </CardHeader>
      <CardContent className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Hexagram hexagram={hexagram} size="sm" className="mr-4" />
            <div>
              <div className="text-sm font-medium">
                {hexagram.id}. {hexagram.name}
              </div>
              {reading.changingLines.length > 0 && (
                <div className="text-xs text-muted-foreground">
                  Changing lines: {reading.changingLines.map(l => l + 1).join(', ')}
                </div>
              )}
            </div>
          </div>
          
          {transformedHexagram && (
            <Hexagram hexagram={transformedHexagram} size="sm" />
          )}
        </div>
        
        {reading.notes && (
          <div className="mt-3 pt-3 border-t text-sm line-clamp-3" title={reading.notes}>
            {reading.notes}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ReadingCard;
