
import React, { useState, useEffect, useCallback } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Reading, getReadings } from '@/utils/ichingData';
import { useReadings } from '@/hooks/useReadings';

interface ReadingDataProviderProps {
  children: (props: {
    readings: Reading[];
    sortedReadings: Reading[];
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    sortField: 'date' | 'hexagram';
    sortOrder: 'asc' | 'desc';
    selectedHexagramFilter: number | null;
    setSelectedHexagramFilter: (hexId: number | null) => void;
    handleSortFieldChange: (field: 'date' | 'hexagram') => void;
    showFilterOptions: boolean;
    setShowFilterOptions: (show: boolean) => void;
    clearFilters: () => void;
    loadReadings: () => void;
    isLoading: boolean;
  }) => React.ReactNode;
}

export const ReadingDataProvider = ({ children }: ReadingDataProviderProps) => {
  const [readings, setReadings] = useState<Reading[]>([]);
  const [showFilterOptions, setShowFilterOptions] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();
  
  const {
    searchTerm,
    setSearchTerm,
    sortField,
    sortOrder,
    selectedHexagramFilter,
    setSelectedHexagramFilter,
    handleSortFieldChange,
    clearFilters,
    sortedReadings
  } = useReadings(readings);
  
  const loadReadings = useCallback(() => {
    setIsLoading(true);
    try {
      const savedReadings = getReadings();
      setReadings(savedReadings);
    } catch (error) {
      console.error('Failed to load readings:', error);
      toast({
        title: "Error",
        description: "Failed to load your readings.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);
  
  useEffect(() => {
    loadReadings();
  }, [loadReadings]);
  
  return children({
    readings,
    sortedReadings,
    searchTerm,
    setSearchTerm,
    sortField,
    sortOrder,
    selectedHexagramFilter,
    setSelectedHexagramFilter,
    handleSortFieldChange,
    showFilterOptions,
    setShowFilterOptions,
    clearFilters,
    loadReadings,
    isLoading
  });
};
