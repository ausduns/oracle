
import React, { useState } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import Hexagram from '@/components/iching/Hexagram';
import HexagramDetails from '@/components/iching/HexagramDetails';
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { hexagrams } from '@/utils/ichingData';

const HexagramsLibrary = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedHexagram, setSelectedHexagram] = useState<number | null>(null);
  
  const filteredHexagrams = hexagrams.filter(hexagram => 
    hexagram.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    hexagram.id.toString().includes(searchTerm)
  );
  
  const handleHexagramClick = (id: number) => {
    setSelectedHexagram(id);
  };
  
  const closeDialog = () => {
    setSelectedHexagram(null);
  };
  
  const selectedHexagramData = hexagrams.find(h => h.id === selectedHexagram);
  
  return (
    <div className="page-container">
      <h1 className="page-header">I Ching Hexagrams</h1>
      
      <div className="relative max-w-xl mx-auto mb-8">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search hexagrams by name or number..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
        {searchTerm && (
          <button 
            onClick={() => setSearchTerm('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-4">
        {filteredHexagrams.map(hexagram => (
          <div 
            key={hexagram.id}
            onClick={() => handleHexagramClick(hexagram.id)}
            className="hexagram-container cursor-pointer"
          >
            <Hexagram 
              hexagram={hexagram} 
              showName={true}
              showNumber={true}
            />
          </div>
        ))}
      </div>
      
      {filteredHexagrams.length === 0 && (
        <div className="text-center py-10">
          <p className="text-muted-foreground">No hexagrams found matching your search.</p>
        </div>
      )}
      
      <Dialog open={selectedHexagram !== null} onOpenChange={closeDialog}>
        <DialogContent className="w-full max-w-4xl p-0 h-auto">
          <DialogHeader className="p-6 pb-0">
            <DialogTitle className="text-2xl font-sans">
              {selectedHexagramData?.id}. {selectedHexagramData?.name}
            </DialogTitle>
          </DialogHeader>
          
          <div className="p-6 pt-4">
            {selectedHexagramData && (
              <HexagramDetails hexagram={selectedHexagramData} />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default HexagramsLibrary;
