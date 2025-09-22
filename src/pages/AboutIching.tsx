
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

const AboutIching = () => {
  return (
    <div className="page-container">
      <h1 className="page-header">About the I Ching</h1>
      
      <div className="max-w-4xl mx-auto space-y-8">
        <Card>
          <CardContent className="pt-6">
            <h2 className="text-2xl font-sans mb-4">The Book of Changes</h2>
            <p className="text-muted-foreground mb-4">
              The I Ching (易經), also known as the Classic of Changes or Book of Changes, is an ancient Chinese divination text and among the oldest of the Chinese classics. Dating back more than 3,000 years, it has influenced philosophy, religion, and various aspects of cultural life in East Asia.
            </p>
            <p className="text-muted-foreground mb-4">
              Originally a divination manual based on cleromancy (the practice of throwing bones or yarrow stalks), the I Ching was transformed over the course of the Zhou dynasty (1046–256 BCE) into a cosmological text with a series of philosophical commentaries known as the "Ten Wings." After becoming part of the Five Classics in the 2nd century BCE, the I Ching was the subject of scholarly commentary and the basis for divination practice for centuries across the Far East.
            </p>
            <p className="text-muted-foreground">
              The core of the I Ching consists of 64 hexagrams, each composed of six horizontal lines that can be either solid (yang) or broken (yin). Each hexagram represents a specific situation or state and is accompanied by texts that guide interpretation.
            </p>
          </CardContent>
        </Card>
        
        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-sans mb-4">Philosophy</h2>
              <p className="text-muted-foreground mb-4">
                The I Ching embodies the Chinese philosophical concept of change. It expresses the notion that the universe is constantly in flux, and that this change occurs according to patterns that can be understood through careful observation.
              </p>
              <p className="text-muted-foreground">
                Central to the I Ching is the concept of yin and yang, complementary forces that interact to create all phenomena. The text suggests that balance between these forces leads to harmony, while imbalance leads to discord.
              </p>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="pt-6">
              <h2 className="text-2xl font-sans mb-4">Divination Practice</h2>
              <p className="text-muted-foreground mb-4">
                Traditionally, consulting the I Ching involved complex rituals using yarrow stalks. A simpler method using three coins emerged later and became the most common practice.
              </p>
              <p className="text-muted-foreground">
                The divination process aims to tap into the universal patterns of change at a particular moment in time to gain insight into situations and guide decision-making. The I Ching does not predict specific events, but rather provides wisdom that can help navigate life's challenges.
              </p>
            </CardContent>
          </Card>
        </div>
        
        <Card>
          <CardContent className="pt-6">
            <h2 className="text-2xl font-sans mb-4">Influence and Modern Relevance</h2>
            <p className="text-muted-foreground mb-4">
              The I Ching has had profound influence on Chinese philosophy, medicine, government, art, and science. It provided the foundation for both Confucian and Taoist thought, and its ideas permeate many aspects of traditional Chinese culture.
            </p>
            <p className="text-muted-foreground mb-4">
              In the 20th century, the I Ching gained popularity in Western cultures through translations by scholars like Richard Wilhelm and Carl Jung's foreword to Wilhelm's translation. Jung saw in the I Ching a means to explore synchronicity—meaningful coincidences that appear to be connected but have no causal relationship.
            </p>
            <p className="text-muted-foreground">
              Today, many people worldwide continue to consult the I Ching for personal guidance, meditation, and philosophical insight. Its emphasis on balance, harmony with nature, and understanding of change resonates with many contemporary concerns.
            </p>
          </CardContent>
        </Card>
        
        <Separator />
        
        <div className="text-center text-muted-foreground italic">
          <p>
            "When a man has learned within his heart what danger and security mean, he has learned the true meaning of divination."
          </p>
          <p className="mt-2">— I Ching</p>
        </div>
      </div>
    </div>
  );
};

export default AboutIching;
