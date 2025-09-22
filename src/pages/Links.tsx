
import React from 'react';
import { ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

const Links = () => {
  return (
    <div className="container mx-auto px-4 py-12 max-w-6xl">
      <h1 className="text-4xl font-serif mb-2">I Ching Resources</h1>
      <p className="text-muted-foreground mb-8 max-w-3xl">
        Explore these valuable resources to deepen your understanding of the I Ching and its applications in modern life.
      </p>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {resourceLinks.map((link, index) => (
          <Card key={index} className="flex flex-col h-full">
            <CardHeader>
              <CardTitle>{link.title}</CardTitle>
              <CardDescription>{link.website}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground">{link.description}</p>
            </CardContent>
            <CardFooter>
              <a 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full"
              >
                <Button variant="outline" className="w-full">
                  Visit Website
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <h2 className="text-2xl font-serif mt-16 mb-4">Academic Resources & Articles</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {academicResources.map((resource, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{resource.title}</CardTitle>
              <CardDescription>{resource.author}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{resource.description}</p>
            </CardContent>
            <CardFooter>
              <a 
                href={resource.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full"
              >
                <Button variant="outline" className="w-full">
                  Read Article
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <h2 className="text-2xl font-serif mt-16 mb-4">Books & Literature</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {bookResources.map((book, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle>{book.title}</CardTitle>
              <CardDescription>{book.author}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{book.description}</p>
            </CardContent>
            <CardFooter>
              <a 
                href={book.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="w-full"
              >
                <Button variant="outline" className="w-full">
                  View Book
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </a>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};

const resourceLinks = [
  {
    title: "The I Ching on the Net",
    website: "ichingonline.net",
    description: "A comprehensive resource for casting virtual coins and exploring hexagram interpretations. Features multiple translations of the I Ching text.",
    url: "https://www.ichingonline.net"
  },
  {
    title: "Yijing Dao",
    website: "yijingdao.org",
    description: "In-depth discussion and analysis of the I Ching with a focus on traditional Chinese perspectives and scholarly interpretations.",
    url: "https://www.yijingdao.org"
  },
  {
    title: "The Gnostic Book of Changes",
    website: "hermetica.info",
    description: "A unique interpretation of the I Ching integrating Western esoteric traditions with traditional Eastern perspectives.",
    url: "https://www.hermetica.info"
  },
  {
    title: "I Ching with Clarity",
    website: "onlinereadingsites.com/clarity",
    description: "Clear, actionable readings and interpretations designed for practical application in everyday life decisions.",
    url: "https://www.onlinereadingsites.com/clarity"
  },
  {
    title: "Carl Jung and the I Ching",
    website: "jungcurrents.com",
    description: "Explores Carl Jung's significant relationship with the I Ching and his concepts of synchronicity as applied to divination.",
    url: "https://www.jungcurrents.com"
  },
  {
    title: "The Virtual Temple of I Ching",
    website: "virtualtemple.org",
    description: "A contemplative space dedicated to the spiritual practice and philosophical understanding of the I Ching.",
    url: "https://www.virtualtemple.org"
  }
];

const academicResources = [
  {
    title: "Synchronicity and the I Ching",
    author: "Marie-Louise von Franz",
    description: "A detailed exploration of Jung's concept of synchronicity and its relationship to the I Ching's divination practice.",
    url: "https://www.academicpublications.org/synchronicity"
  },
  {
    title: "The Evolution of the I Ching: From Divination to Philosophy",
    author: "Dr. Edward Shaughnessy",
    description: "Traces the historical development of the I Ching from its origins as a divination tool to its elaboration as a philosophical text.",
    url: "https://www.jstor.org/evolution-iching"
  },
  {
    title: "Binary Logic and the I Ching",
    author: "Prof. Leibniz Foundation",
    description: "Examines Gottfried Wilhelm Leibniz's fascination with the I Ching's binary structure and its influence on modern computing concepts.",
    url: "https://www.binaryhistory.org/leibniz-iching"
  },
  {
    title: "Archaeological Evidence for Early I Ching Practice",
    author: "Asian Archaeology Journal",
    description: "Recent archaeological findings that provide insight into how the I Ching was used in ancient China during the Zhou Dynasty.",
    url: "https://www.asianarchaeology.org/early-iching"
  }
];

const bookResources = [
  {
    title: "The Archetypal Significance of the I Ching",
    author: "C.G. Jung",
    description: "Jung's foreword to Wilhelm's translation, exploring psychological dimensions of the I Ching.",
    url: "https://www.amazon.com/dp/069109750X"
  },
  {
    title: "The Hero with a Thousand Faces",
    author: "Joseph Campbell",
    description: "While not specifically about the I Ching, Campbell's work on universal mythological patterns complements I Ching study.",
    url: "https://www.amazon.com/dp/1577315936"
  },
  {
    title: "The Tao of Psychology",
    author: "Jean Shinoda Bolen",
    description: "Explores synchronicity as a bridge between Eastern philosophy and Western psychology, with significant I Ching references.",
    url: "https://www.amazon.com/dp/0062504436"
  }
];

export default Links;
