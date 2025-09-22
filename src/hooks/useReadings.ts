
import { useState, useMemo } from 'react';
import { Reading, getHexagramById } from '@/utils/ichingData';

interface UseReadingsOptions {
  initialSortField?: 'date' | 'hexagram';
  initialSortOrder?: 'asc' | 'desc';
}

export const useReadings = (readings: Reading[], options: UseReadingsOptions = {}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState<'date' | 'hexagram'>(
    options.initialSortField || 'date'
  );
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>(
    options.initialSortOrder || 'desc'
  );
  const [selectedHexagramFilter, setSelectedHexagramFilter] = useState<number | null>(null);

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  const handleSortFieldChange = (field: 'date' | 'hexagram') => {
    setSortField(field);
    if (field !== sortField) {
      setSortOrder('desc');
    } else {
      toggleSortOrder();
    }
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedHexagramFilter(null);
  };

  const filteredReadings = useMemo(() => {
    return readings.filter(reading => {
      const hexagram = getHexagramById(reading.hexagram);
      const matchesSearch = searchTerm === '' || 
        reading.question.toLowerCase().includes(searchTerm.toLowerCase()) || 
        (hexagram && hexagram.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        reading.notes.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesHexagram = selectedHexagramFilter === null || 
        reading.hexagram === selectedHexagramFilter;
      
      return matchesSearch && matchesHexagram;
    });
  }, [readings, searchTerm, selectedHexagramFilter]);

  const sortedReadings = useMemo(() => {
    return [...filteredReadings].sort((a, b) => {
      if (sortField === 'date') {
        return sortOrder === 'asc' 
          ? new Date(a.date).getTime() - new Date(b.date).getTime()
          : new Date(b.date).getTime() - new Date(a.date).getTime();
      } else {
        return sortOrder === 'asc' 
          ? a.hexagram - b.hexagram
          : b.hexagram - a.hexagram;
      }
    });
  }, [filteredReadings, sortField, sortOrder]);

  return {
    searchTerm,
    setSearchTerm,
    sortField,
    sortOrder,
    selectedHexagramFilter,
    setSelectedHexagramFilter,
    handleSortFieldChange,
    toggleSortOrder,
    clearFilters,
    filteredReadings,
    sortedReadings,
  };
};
