
import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

const Books = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <h1 className="text-4xl font-serif mb-2">I Ching Books & Resources</h1>
      <p className="text-muted-foreground mb-8 max-w-3xl">
        Expand your understanding of the I Ching with our curated selection of books, translations, and learning resources.
      </p>
      
      <Tabs defaultValue="store" className="mb-12">
        <TabsList className="mb-8">
          <TabsTrigger value="store" className="text-base">
            <ShoppingBag className="mr-2 h-4 w-4" />
            Book Store
          </TabsTrigger>
          <TabsTrigger value="affiliate" className="text-base">
            <ExternalLink className="mr-2 h-4 w-4" />
            Affiliate Links
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="store">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {bookStore.map((book, index) => (
              <Card key={index} className="flex flex-col h-full">
                <CardHeader>
                  <div className="aspect-[2/3] overflow-hidden rounded-md bg-muted mb-4 flex items-center justify-center">
                    {book.imageUrl ? (
                      <img 
                        src={book.imageUrl} 
                        alt={book.title} 
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="text-muted-foreground text-xs">No image available</div>
                    )}
                  </div>
                  <CardTitle>{book.title}</CardTitle>
                  <CardDescription>{book.author}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground mb-4">{book.description}</p>
                  <div className="font-medium text-lg">${book.price.toFixed(2)}</div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" onClick={() => console.log(`Buy ${book.title}`)}>
                    Buy Now
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="affiliate">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {affiliateLinks.map((book, index) => (
              <Card key={index} className="flex flex-col h-full">
                <CardHeader>
                  <div className="aspect-[2/3] overflow-hidden rounded-md bg-muted mb-4 flex items-center justify-center">
                    {book.imageUrl ? (
                      <img 
                        src={book.imageUrl} 
                        alt={book.title} 
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <div className="text-muted-foreground text-xs">No image available</div>
                    )}
                  </div>
                  <CardTitle>{book.title}</CardTitle>
                  <CardDescription>{book.author}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground">{book.description}</p>
                </CardContent>
                <CardFooter>
                  <a 
                    href={book.affiliateLink} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="w-full"
                  >
                    <Button className="w-full">
                      View on Amazon
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

const bookStore = [
  {
    title: "The Complete I Ching: The Definitive Translation",
    author: "Alfred Huang",
    description: "Master Alfred Huang's complete translation of the I Ching, featuring clear interpretations and practical insights for modern readers.",
    price: 24.99,
    imageUrl: "https://placehold.co/400x600?text=I+Ching+Book"
  },
  {
    title: "The I Ching: A Guide to Life's Turning Points",
    author: "Brian Browne Walker",
    description: "A simple yet profound interpretation of the ancient oracle, focusing on personal transformation and decision-making.",
    price: 18.99,
    imageUrl: "https://placehold.co/400x600?text=I+Ching+Guide"
  },
  {
    title: "The Living I Ching: Using Ancient Chinese Wisdom",
    author: "Deng Ming-Dao",
    description: "Explore the practical applications of I Ching wisdom in daily life with this modern interpretation by a renowned Taoist master.",
    price: 22.50,
    imageUrl: "https://placehold.co/400x600?text=Living+I+Ching"
  },
  {
    title: "I Ching: The Book of Changes",
    author: "Richard Wilhelm (Translator)",
    description: "The classic Wilhelm translation with detailed explanations of each hexagram and line interpretation.",
    price: 29.99,
    imageUrl: "https://placehold.co/400x600?text=Wilhelm+Translation"
  },
  {
    title: "The Everyday I Ching",
    author: "Sarah Dening",
    description: "A practical, accessible guide to using the I Ching for everyday decisions and personal growth.",
    price: 19.95,
    imageUrl: "https://placehold.co/400x600?text=Everyday+I+Ching"
  },
  {
    title: "Total I Ching: Myths for Change",
    author: "Stephen Karcher",
    description: "A revolutionary new translation that reveals the I Ching's roots in shamanic ritual and mythology.",
    price: 26.50,
    imageUrl: "https://placehold.co/400x600?text=Total+I+Ching"
  }
];

const affiliateLinks = [
  {
    title: "The I Ching or Book of Changes",
    author: "Richard Wilhelm (Translator), Cary F. Baynes (Translator)",
    description: "The Wilhelm/Baynes translation is considered the definitive English translation of this ancient Chinese divination text.",
    affiliateLink: "https://www.amazon.com/dp/069109750X",
    imageUrl: "https://placehold.co/400x600?text=Wilhelm+I+Ching"
  },
  {
    title: "I Ching: The Essential Translation",
    author: "John Minford (Translator)",
    description: "A fresh, contemporary translation that preserves the ancient wisdom while making it accessible for modern readers.",
    affiliateLink: "https://www.amazon.com/dp/0143106929",
    imageUrl: "https://placehold.co/400x600?text=Essential+Translation"
  },
  {
    title: "The Complete I Ching",
    author: "Alfred Huang",
    description: "A modern, accessible translation from a renowned I Ching master, with detailed commentary and practical insights.",
    affiliateLink: "https://www.amazon.com/dp/1594773866",
    imageUrl: "https://placehold.co/400x600?text=Complete+I+Ching"
  },
  {
    title: "I Ching: Walking Your Path, Creating Your Future",
    author: "Hilary Barrett",
    description: "A practical guide focusing on how to use the I Ching effectively for personal guidance and decision-making.",
    affiliateLink: "https://www.amazon.com/dp/1848379501",
    imageUrl: "https://placehold.co/400x600?text=Walking+Your+Path"
  },
  {
    title: "The Living I Ching",
    author: "Deng Ming-Dao",
    description: "Using ancient Chinese wisdom to shape your life and transform your world through understanding the dynamic balance of opposites.",
    affiliateLink: "https://www.amazon.com/dp/0060850027",
    imageUrl: "https://placehold.co/400x600?text=Living+I+Ching"
  },
  {
    title: "Understanding the I Ching",
    author: "Hellmut Wilhelm & Richard Wilhelm",
    description: "An essential companion to the I Ching that helps readers understand the history, philosophy, and practical use of this ancient oracle.",
    affiliateLink: "https://www.amazon.com/dp/0691001715",
    imageUrl: "https://placehold.co/400x600?text=Understanding+I+Ching"
  }
];

export default Books;
