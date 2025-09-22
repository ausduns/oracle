
import type { Reading } from '@/types/iching';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'iching_readings';

export const saveReading = (reading: Reading): void => {
  const readings = getReadings();
  readings.push(reading);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(readings));
};

export const getReadings = (): Reading[] => {
  const storageData = localStorage.getItem(STORAGE_KEY);
  if (!storageData) return [];
  
  try {
    return JSON.parse(storageData);
  } catch (error) {
    console.error('Failed to parse readings from storage:', error);
    return [];
  }
};

export const deleteReading = (id: string): void => {
  const readings = getReadings();
  const updatedReadings = readings.filter(reading => reading.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReadings));
};

export const updateReading = (updatedReading: Reading): void => {
  const readings = getReadings();
  const updatedReadings = readings.map(reading => 
    reading.id === updatedReading.id ? updatedReading : reading
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedReadings));
};
