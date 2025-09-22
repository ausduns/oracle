
import React from 'react';
import { Filter, Calendar, SortAsc, SortDesc } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Hexagram } from '@/types/iching';

interface ReadingFiltersProps {
  showFilterOptions: boolean;
  sortField: 'date' | 'hexagram';
  sortOrder: 'asc' | 'desc';
  onToggleFilters: () => void;
  onSortFieldChange: (field: 'date' | 'hexagram') => void;
  onSortOrderToggle: () => void;
}

const ReadingFilters = ({
  showFilterOptions,
  sortField,
  sortOrder,
  onToggleFilters,
  onSortFieldChange,
  onSortOrderToggle
}: ReadingFiltersProps) => {
  return (
    <div className="flex space-x-2">
      <Button 
        variant="outline" 
        size="icon"
        onClick={onToggleFilters}
        className={showFilterOptions ? 'bg-secondary' : ''}
      >
        <Filter size={18} />
      </Button>
      
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="sm" className="flex items-center gap-1">
            {sortField === 'date' ? (
              <>
                <Calendar size={16} />
                <span className="hidden sm:inline">Date</span>
              </>
            ) : (
              <>
                <span className="hidden sm:inline">Hexagram</span>
              </>
            )}
            {sortOrder === 'asc' ? (
              <SortAsc size={16} />
            ) : (
              <SortDesc size={16} />
            )}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => onSortFieldChange('date')}>
            <Calendar size={16} className="mr-2" />
            Sort by Date
          </DropdownMenuItem>
          <DropdownMenuItem onClick={() => onSortFieldChange('hexagram')}>
            Sort by Hexagram
          </DropdownMenuItem>
          <DropdownMenuItem onClick={onSortOrderToggle}>
            {sortOrder === 'asc' ? (
              <>
                <SortDesc size={16} className="mr-2" />
                Sort Descending
              </>
            ) : (
              <>
                <SortAsc size={16} className="mr-2" />
                Sort Ascending
              </>
            )}
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};

export default ReadingFilters;
