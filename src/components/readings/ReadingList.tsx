
import React from 'react';
import { Reading } from '@/types/iching';
import ReadingCard from './ReadingCard';
import { motion } from 'framer-motion';

interface ReadingListProps {
  readings: Reading[];
  onEdit: (reading: Reading) => void;
  onDelete: (id: string) => void;
}

const ReadingList = ({ readings, onEdit, onDelete }: ReadingListProps) => {
  if (readings.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No readings match your search criteria.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {readings.map((reading, index) => (
        <motion.div
          key={reading.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <ReadingCard
            reading={reading}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default ReadingList;
