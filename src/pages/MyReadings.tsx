
import React, { useState } from 'react';
import { Download, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuthContext';
import { Reading, deleteReading, updateReading } from '@/utils/ichingData';
import { exportReadingsToCSV } from '@/utils/exportReadings';
import ReadingCard from '@/components/readings/ReadingCard';
import ReadingSearch from '@/components/readings/ReadingSearch';
import ReadingFilters from '@/components/readings/ReadingFilters';
import ReadingEditDialog from '@/components/readings/ReadingEditDialog';
import HexagramFilter from '@/components/readings/HexagramFilter';
import EmptyState from '@/components/readings/EmptyState';
import ReadingList from '@/components/readings/ReadingList';
import { ReadingDataProvider } from '@/components/readings/ReadingDataProvider';

const MyReadings = () => {
  const [editingReading, setEditingReading] = useState<Reading | null>(null);
  const [editedNotes, setEditedNotes] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  
  const { toast } = useToast();
  const { user } = useAuth();
  
  const handleDelete = (id: string) => {
    try {
      deleteReading(id);
      toast({
        title: "Reading Deleted",
        description: "Your reading has been deleted successfully.",
      });
    } catch (error) {
      console.error('Failed to delete reading:', error);
      toast({
        title: "Error",
        description: "Failed to delete the reading.",
        variant: "destructive",
      });
    }
  };
  
  const handleEdit = (reading: Reading) => {
    setEditingReading(reading);
    setEditedNotes(reading.notes);
    setIsEditing(true);
  };
  
  const saveEdit = () => {
    if (!editingReading) return;
    
    try {
      const updatedReading = {
        ...editingReading,
        notes: editedNotes
      };
      
      updateReading(updatedReading);
      
      toast({
        title: "Notes Updated",
        description: "Your reading notes have been updated successfully.",
      });
      
      setIsEditing(false);
      setEditingReading(null);
    } catch (error) {
      console.error('Failed to update reading:', error);
      toast({
        title: "Error",
        description: "Failed to update the reading notes.",
        variant: "destructive",
      });
    }
  };

  const handleExport = async (readings: Reading[]) => {
    if (readings.length === 0) {
      toast({
        title: "No readings to export",
        description: "You need to have at least one reading to export.",
        variant: "destructive",
      });
      return;
    }
    
    setIsExporting(true);
    
    try {
      await exportReadingsToCSV(readings);
      toast({
        title: "Export Successful",
        description: "Your readings have been downloaded as a CSV file.",
      });
    } catch (error) {
      console.error('Failed to export readings:', error);
      toast({
        title: "Export Failed",
        description: "Failed to download your readings. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsExporting(false);
    }
  };
  
  return (
    <ReadingDataProvider>
      {({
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
      }) => (
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-serif">My Readings</h1>
            <Button 
              onClick={() => handleExport(readings)}
              variant="outline" 
              className="flex items-center gap-2"
              disabled={isExporting || readings.length === 0}
            >
              {isExporting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Exporting...</span>
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  <span>Export CSV</span>
                </>
              )}
            </Button>
          </div>
          
          <div className="flex flex-wrap items-center justify-between gap-4">
            <ReadingSearch 
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
            />
            
            <ReadingFilters 
              showFilterOptions={showFilterOptions}
              sortField={sortField}
              sortOrder={sortOrder}
              onToggleFilters={() => setShowFilterOptions(!showFilterOptions)}
              onSortFieldChange={handleSortFieldChange}
              onSortOrderToggle={() => handleSortFieldChange(sortField)}
            />
          </div>
          
          {showFilterOptions && (
            <div className="bg-background border rounded-lg p-4">
              <HexagramFilter
                readings={readings}
                selectedHexagramFilter={selectedHexagramFilter}
                onHexagramSelect={setSelectedHexagramFilter}
                onClearFilters={clearFilters}
              />
            </div>
          )}
          
          <div className="bg-background border rounded-lg p-4 shadow-sm">
            {readings.length === 0 ? (
              <EmptyState />
            ) : (
              <ReadingList 
                readings={sortedReadings}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            )}
          </div>
          
          <ReadingEditDialog
            reading={editingReading}
            editedNotes={editedNotes}
            isOpen={isEditing}
            onClose={() => setIsEditing(false)}
            onSave={saveEdit}
            onNotesChange={setEditedNotes}
          />
        </div>
      )}
    </ReadingDataProvider>
  );
};

export default MyReadings;
