
import React from 'react';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const EmptyState = () => {
  return (
    <div className="text-center py-12 px-4 rounded-lg bg-background/50">
      <div className="max-w-md mx-auto">
        <div className="mb-6 bg-accent/10 inline-flex p-3 rounded-full">
          <Plus size={24} className="text-accent" />
        </div>
        <h3 className="text-2xl font-serif font-medium mb-3">No Readings Yet</h3>
        <p className="text-muted-foreground mb-6">
          You haven't saved any I Ching readings. Start your journey by creating your first reading.
        </p>
        <Button asChild className="bg-accent hover:bg-accent/90 transition-colors">
          <Link to="/" className="flex items-center">
            <Plus size={18} className="mr-2" />
            Create Your First Reading
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default EmptyState;
