
import React from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface ReadingSearchProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
}

const ReadingSearch = ({ searchTerm, onSearchChange }: ReadingSearchProps) => {
  return (
    <div className="flex-1 relative min-w-[200px]">
      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
      <Input
        placeholder="Search questions, hexagrams, or notes..."
        value={searchTerm}
        onChange={(e) => onSearchChange(e.target.value)}
        className="pl-10"
      />
      {searchTerm && (
        <button 
          onClick={() => onSearchChange('')}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
};

export default ReadingSearch;
