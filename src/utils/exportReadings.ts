
import { Reading } from '@/types/iching';
import { getHexagramById } from './ichingData';

export const exportReadingsToCSV = async (readings: Reading[]): Promise<void> => {
  return new Promise((resolve, reject) => {
    try {
      if (readings.length === 0) {
        throw new Error("No readings to export");
      }
      
      let csv = 'Date,Question,Hexagram,Changing Lines,Transformed Hexagram,Notes\n';
      
      readings.forEach(reading => {
        const hexagram = getHexagramById(reading.hexagram);
        const hexagramName = hexagram ? `${hexagram.id}. ${hexagram.name}` : `Unknown`;
        
        const transformedHexagram = reading.transformedHexagram 
          ? getHexagramById(reading.transformedHexagram) 
          : null;
        
        const transformedName = transformedHexagram 
          ? `${transformedHexagram.id}. ${transformedHexagram.name}` 
          : 'None';
        
        const changingLines = reading.changingLines?.length 
          ? reading.changingLines.map(l => l + 1).join(', ') 
          : 'None';
        
        const formattedDate = new Date(reading.date).toLocaleDateString();
        
        const escapedQuestion = `"${reading.question.replace(/"/g, '""')}"`;
        const escapedNotes = `"${reading.notes.replace(/"/g, '""')}"`;
        
        csv += `${formattedDate},${escapedQuestion},${hexagramName},${changingLines},${transformedName},${escapedNotes}\n`;
      });
      
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-').substring(0, 19);
      const filename = `i-ching-readings-${timestamp}.csv`;
      
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      
      // Clean up
      setTimeout(() => {
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        resolve();
      }, 100);
      
    } catch (error) {
      console.error('Export failed:', error);
      reject(error);
    }
  });
};
