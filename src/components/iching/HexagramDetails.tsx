
import React, { useState } from 'react';
import Hexagram from '@/components/iching/Hexagram';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Hexagram as HexagramType, Trigram, getHexagramById, getTrigramById } from '@/utils/ichingData';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Tag } from 'lucide-react';
import { useReadingPersistence } from '@/hooks/useReadingPersistence';

interface HexagramDetailsProps {
  hexagram: HexagramType;
  transformedHexagram?: HexagramType | null;
  changingLines?: number[];
  question?: string;
}

const HexagramDetails = ({
  hexagram,
  transformedHexagram = null,
  changingLines = [],
  question = ""
}: HexagramDetailsProps) => {
  const upperTrigram = getTrigramById(hexagram.upperTrigram);
  const lowerTrigram = getTrigramById(hexagram.lowerTrigram);
  const [notes, setNotes] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const { isAuthenticated, saveCurrentReading } = useReadingPersistence();

  const handleSaveReading = () => {
    if (!isAuthenticated) {
      // Show auth modal logic here
      return;
    }

    saveCurrentReading(
      hexagram.id,
      question,
      changingLines,
      transformedHexagram?.id || null,
      notes,
      tags
    );
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="mt-8 bg-card p-6 rounded-lg border border-border">
      <div className="flex flex-wrap items-center justify-between mb-6">
        <div className="flex items-center mb-4 md:mb-0">
          <Hexagram hexagram={hexagram} size="lg" changingLines={changingLines} className="mr-6" />
          <div>
            <h2 className="text-3xl font-serif py-0 my-0">{hexagram.name}</h2>
            <div className="flex items-center mt-1">
              <span className="text-xl font-serif mr-2">{hexagram.nameCharacter}</span>
              <span className="text-sm text-muted-foreground">Hexagram {hexagram.id}</span>
            </div>
          </div>
        </div>
        
        {transformedHexagram && <div className="flex flex-col items-center">
            <span className="text-sm text-muted-foreground mb-2">Transforms to</span>
            <Hexagram hexagram={transformedHexagram} size="md" />
          </div>}
      </div>
      
      <Tabs defaultValue="hexagram" className="w-full">
        <TabsList className="grid grid-cols-4 mb-6">
          <TabsTrigger value="hexagram">Cast Hexagram</TabsTrigger>
          <TabsTrigger value="changing" disabled={changingLines.length === 0}>
            Changing Lines
          </TabsTrigger>
          <TabsTrigger value="transformed" disabled={!transformedHexagram}>
            Transformed
          </TabsTrigger>
          <TabsTrigger value="trigrams">Trigrams</TabsTrigger>
        </TabsList>

        {/* Fixed height container for all tab content */}
        <div className="w-full mx-auto h-[420px] overflow-hidden">
          <TabsContent value="hexagram" className="space-y-4 h-full overflow-y-auto">
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-serif mb-2">The Judgment</h3>
                <p className="text-muted-foreground">{hexagram.judgment}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-serif mb-2">The Image</h3>
                <p className="text-muted-foreground">{hexagram.image}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-serif mb-2">Description</h3>
                <p className="text-muted-foreground">{hexagram.description}</p>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="changing" className="space-y-4 h-full overflow-y-auto">
            <div>
              <h3 className="text-lg font-serif mb-4">Changing Lines</h3>
              {changingLines.length > 0 ? (
                <ul className="space-y-4">
                  {changingLines.map(lineIndex => (
                    <li key={lineIndex} className="border-b pb-3">
                      <div className="font-medium mb-1">Line {lineIndex + 1}</div>
                      <div className="text-muted-foreground">{hexagram.lines[lineIndex]}</div>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground italic">No changing lines in this reading.</p>
              )}
            </div>
          </TabsContent>
          
          <TabsContent value="transformed" className="space-y-4 h-full overflow-y-auto">
            {transformedHexagram ? (
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-serif mb-2">
                    Transformed Hexagram: {transformedHexagram.id}. {transformedHexagram.name}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {transformedHexagram.description}
                  </p>
                </div>
                
                <div>
                  <h3 className="text-lg font-serif mb-2">The Judgment</h3>
                  <p className="text-muted-foreground">{transformedHexagram.judgment}</p>
                </div>
                
                <div>
                  <h3 className="text-lg font-serif mb-2">The Image</h3>
                  <p className="text-muted-foreground">{transformedHexagram.image}</p>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground italic">
                No transformed hexagram in this reading.
              </p>
            )}
          </TabsContent>
          
          <TabsContent value="trigrams" className="space-y-4 h-full overflow-y-auto">
            {upperTrigram && lowerTrigram ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-serif mb-2">Upper Trigram: {upperTrigram.name}</h3>
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl flex-shrink-0">{upperTrigram.symbol}</div>
                    <div className="space-y-1">
                      <div className="truncate">
                        <span className="font-medium">Nature:</span>{' '}
                        <span className="text-muted-foreground">{upperTrigram.nature}</span>
                      </div>
                      <div className="truncate">
                        <span className="font-medium">Image:</span>{' '}
                        <span className="text-muted-foreground">{upperTrigram.image}</span>
                      </div>
                      <div className="truncate">
                        <span className="font-medium">Family:</span>{' '}
                        <span className="text-muted-foreground">{upperTrigram.family}</span>
                      </div>
                      <div className="truncate">
                        <span className="font-medium">Attribute:</span>{' '}
                        <span className="text-muted-foreground">{upperTrigram.attribute}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="border rounded-lg p-4">
                  <h3 className="text-lg font-serif mb-2">Lower Trigram: {lowerTrigram.name}</h3>
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl flex-shrink-0">{lowerTrigram.symbol}</div>
                    <div className="space-y-1">
                      <div className="truncate">
                        <span className="font-medium">Nature:</span>{' '}
                        <span className="text-muted-foreground">{lowerTrigram.nature}</span>
                      </div>
                      <div className="truncate">
                        <span className="font-medium">Image:</span>{' '}
                        <span className="text-muted-foreground">{lowerTrigram.image}</span>
                      </div>
                      <div className="truncate">
                        <span className="font-medium">Family:</span>{' '}
                        <span className="text-muted-foreground">{lowerTrigram.family}</span>
                      </div>
                      <div className="truncate">
                        <span className="font-medium">Attribute:</span>{' '}
                        <span className="text-muted-foreground">{lowerTrigram.attribute}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-muted-foreground italic">Trigram data not available.</p>
            )}
          </TabsContent>
        </div>
      </Tabs>

      <div className="mt-8 border-t pt-6">
        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Notes:</label>
          <Textarea 
            value={notes} 
            onChange={(e) => setNotes(e.target.value)} 
            placeholder="Add your notes here..."
            maxLength={255}
            className="min-h-[100px]"
          />
          <p className="text-xs text-muted-foreground mt-1">
            {notes.length}/255 characters
          </p>
        </div>
        
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Tags:</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {tags.map((tag) => (
              <div key={tag} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full flex items-center text-sm">
                #{tag}
                <button
                  onClick={() => handleRemoveTag(tag)}
                  className="ml-2 text-muted-foreground hover:text-foreground"
                  aria-label={`Remove ${tag} tag`}
                >
                  &times;
                </button>
              </div>
            ))}
          </div>
          <div className="flex">
            <Input
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              placeholder="Add a tag..."
              className="mr-2"
            />
            <Button 
              onClick={handleAddTag}
              variant="outline"
              type="button"
            >
              <Tag size={16} className="mr-2" />
              Add
            </Button>
          </div>
        </div>
        
        <Button onClick={handleSaveReading} className="bg-accent hover:bg-accent/90 text-white">
          Save Reading
        </Button>
      </div>
    </div>
  );
};

export default HexagramDetails;
