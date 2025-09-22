
import React, { useState } from 'react';
import { zodiacSigns, calculateZodiacSign, ZodiacSign } from '@/utils/ichingData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { zodiacSigns as allSigns } from '@/utils/ichingData';
import { 
  Card, 
  CardContent, 
  CardDescription, 
  CardFooter, 
  CardHeader, 
  CardTitle 
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const ChineseZodiac = () => {
  const [birthYear, setBirthYear] = useState<string>('');
  const [zodiacSign, setZodiacSign] = useState<ZodiacSign | null>(null);
  const [showAllSigns, setShowAllSigns] = useState(false);
  
  const currentYear = new Date().getFullYear();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const year = parseInt(birthYear);
    
    if (isNaN(year) || year < 1900 || year > currentYear) {
      return;
    }
    
    const sign = calculateZodiacSign(year);
    setZodiacSign(sign);
  };
  
  return (
    <div className="page-container">
      <h1 className="page-header">Chinese Zodiac</h1>
      
      <div className="max-w-4xl mx-auto">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Discover Your Chinese Zodiac Sign</CardTitle>
            <CardDescription>
              Enter your birth year to find your Chinese zodiac animal and element
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="w-full sm:w-64">
                <Label htmlFor="birthYear">Birth Year</Label>
                <Input
                  id="birthYear"
                  type="number"
                  min="1900"
                  max={currentYear}
                  value={birthYear}
                  onChange={(e) => setBirthYear(e.target.value)}
                  placeholder="Enter birth year"
                  required
                />
              </div>
              <Button type="submit">Find My Sign</Button>
            </form>
          </CardContent>
        </Card>
        
        {zodiacSign && (
          <div className="mb-12 animate-fade-in">
            <Card className="border-2 border-accent">
              <CardHeader>
                <CardTitle className="text-2xl font-serif">Your Zodiac Sign: {zodiacSign.animal}</CardTitle>
                <CardDescription>Element: {zodiacSign.element}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-medium text-lg mb-2">Personality Traits</h3>
                  <p className="text-muted-foreground">{zodiacSign.personality}</p>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-medium mb-2">Best Compatibility</h3>
                    <div className="flex flex-wrap gap-2">
                      {zodiacSign.compatibility.map(animal => (
                        <span 
                          key={animal} 
                          className="px-3 py-1 bg-secondary rounded-full text-sm"
                        >
                          {animal}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-2">Poor Compatibility</h3>
                    <div className="flex flex-wrap gap-2">
                      {zodiacSign.incompatibility.map(animal => (
                        <span 
                          key={animal} 
                          className="px-3 py-1 bg-secondary rounded-full text-sm"
                        >
                          {animal}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-medium mb-2">Lucky Numbers</h3>
                    <div className="flex flex-wrap gap-2">
                      {zodiacSign.luckyNumbers.map(number => (
                        <span 
                          key={number} 
                          className="px-3 py-1 bg-secondary rounded-full text-sm"
                        >
                          {number}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-medium mb-2">Lucky Colors</h3>
                    <div className="flex flex-wrap gap-2">
                      {zodiacSign.luckyColors.map(color => (
                        <span 
                          key={color} 
                          className="px-3 py-1 bg-secondary rounded-full text-sm"
                        >
                          {color}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div>
                  <h3 className="font-medium mb-2">Recent/Upcoming Years</h3>
                  <div className="flex flex-wrap gap-2">
                    {zodiacSign.years
                      .filter(year => year >= 1980)
                      .map(year => (
                        <span 
                          key={year} 
                          className="px-3 py-1 bg-secondary rounded-full text-sm"
                        >
                          {year}
                        </span>
                      ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
        
        <div className="mb-8 flex justify-center">
          <Button 
            variant="outline"
            onClick={() => setShowAllSigns(!showAllSigns)}
          >
            {showAllSigns ? 'Hide All Signs' : 'View All Zodiac Signs'}
          </Button>
        </div>
        
        {showAllSigns && (
          <Tabs defaultValue="rat" className="mb-12">
            <TabsList className="flex flex-wrap h-auto mb-6">
              {allSigns.map(sign => (
                <TabsTrigger 
                  key={sign.animal} 
                  value={sign.animal.toLowerCase()}
                  className="py-2"
                >
                  {sign.animal}
                </TabsTrigger>
              ))}
            </TabsList>
            
            {allSigns.map(sign => (
              <TabsContent key={sign.animal} value={sign.animal.toLowerCase()}>
                <Card>
                  <CardHeader>
                    <CardTitle className="text-2xl font-serif">{sign.animal}</CardTitle>
                    <CardDescription>Element: {sign.element}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="font-medium text-lg mb-2">Personality Traits</h3>
                      <p className="text-muted-foreground">{sign.personality}</p>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-medium mb-2">Best Compatibility</h3>
                        <div className="flex flex-wrap gap-2">
                          {sign.compatibility.map(animal => (
                            <span 
                              key={animal} 
                              className="px-3 py-1 bg-secondary rounded-full text-sm"
                            >
                              {animal}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-medium mb-2">Poor Compatibility</h3>
                        <div className="flex flex-wrap gap-2">
                          {sign.incompatibility.map(animal => (
                            <span 
                              key={animal} 
                              className="px-3 py-1 bg-secondary rounded-full text-sm"
                            >
                              {animal}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <h3 className="font-medium mb-2">Lucky Numbers</h3>
                        <div className="flex flex-wrap gap-2">
                          {sign.luckyNumbers.map(number => (
                            <span 
                              key={number} 
                              className="px-3 py-1 bg-secondary rounded-full text-sm"
                            >
                              {number}
                            </span>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="font-medium mb-2">Lucky Colors</h3>
                        <div className="flex flex-wrap gap-2">
                          {sign.luckyColors.map(color => (
                            <span 
                              key={color} 
                              className="px-3 py-1 bg-secondary rounded-full text-sm"
                            >
                              {color}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-medium mb-2">Recent/Upcoming Years</h3>
                      <div className="flex flex-wrap gap-2">
                        {sign.years
                          .filter(year => year >= 1980 && year <= currentYear + 8)
                          .map(year => (
                            <span 
                              key={year} 
                              className="px-3 py-1 bg-secondary rounded-full text-sm"
                            >
                              {year}
                            </span>
                          ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            ))}
          </Tabs>
        )}
        
        <Card>
          <CardHeader>
            <CardTitle>About the Chinese Zodiac</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4">
              The Chinese Zodiac, or Shengxiao, is a repeating 12-year cycle of animal signs and their ascribed attributes. Each year is represented by one of 12 animals: Rat, Ox, Tiger, Rabbit, Dragon, Snake, Horse, Goat, Monkey, Rooster, Dog, and Pig.
            </p>
            <p className="text-muted-foreground mb-4">
              In Chinese culture, it is believed that people born in a given year take on the personality traits of that year's animal. The year of your birth also determines your element (Wood, Fire, Earth, Metal, or Water), which further influences your character.
            </p>
            <p className="text-muted-foreground">
              The Chinese Zodiac is deeply integrated with the I Ching, as both systems share foundational concepts of yin and yang, the five elements, and cyclical time. Together, they form a comprehensive cosmological system for understanding the universe and one's place within it.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ChineseZodiac;
