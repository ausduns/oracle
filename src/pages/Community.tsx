
import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageSquare, Users, Shield, HeartHandshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuthContext';
import { useSubscription } from '@/hooks/useSubscription';
import AuthModal from '@/components/auth/AuthModal';

const Community = () => {
  const { user } = useAuth();
  const { isSubscribed, initiateCheckout } = useSubscription();
  const [isAuthModalOpen, setIsAuthModalOpen] = React.useState(false);
  
  const features = [
    {
      title: "Connect with Fellow I Ching Enthusiasts",
      description: "Share your experiences, readings, and insights with a supportive community of like-minded individuals on their own journey of self-discovery.",
      icon: Users
    },
    {
      title: "Get Help Understanding Readings",
      description: "Stuck on interpreting a complex hexagram? Post your reading and get thoughtful perspectives from experienced practitioners.",
      icon: MessageSquare
    },
    {
      title: "Safe and Moderated Space",
      description: "Our forum is carefully moderated to maintain a respectful, supportive atmosphere where everyone feels welcome to participate.",
      icon: Shield
    },
    {
      title: "Build Lasting Connections",
      description: "Form meaningful relationships with others who share your interest in the ancient wisdom of the I Ching.",
      icon: HeartHandshake
    }
  ];

  const handleGetAccess = () => {
    if (!user) {
      setIsAuthModalOpen(true);
      return;
    }
    
    if (!isSubscribed) {
      // Use the same price ID as in Pricing.tsx
      initiateCheckout('price_1OvC8ZJjm0szehbA8BrGk1pY');
      return;
    }
    
    window.location.href = '/forum';
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-background to-accent/5">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl font-serif mb-6 font-semibold sm:text-6xl">
              Join Our <span className="text-accent">I Ching Community</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-10 max-w-3xl mx-auto">
              Connect with fellow practitioners, share your experiences, and deepen your 
              understanding of the ancient wisdom of the I Ching.
            </p>
            <Button 
              size="lg" 
              className="bg-accent hover:bg-accent/90 text-white font-medium px-8"
              onClick={handleGetAccess}
            >
              {isSubscribed ? "Enter Forum" : "Get Premium Access"}
            </Button>
            {isSubscribed && (
              <p className="text-sm text-muted-foreground mt-4">
                As a premium member, you have unlimited access to our community forum.
              </p>
            )}
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-semibold mb-4">Why Join Our Community?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our exclusive forum brings together I Ching enthusiasts from around the world, creating 
              a space for sharing wisdom, asking questions, and forming connections.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-lg border border-border bg-card"
              >
                <feature.icon className="h-10 w-10 text-accent mb-4" />
                <h3 className="text-xl font-medium mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-accent/5">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-serif font-semibold mb-4">What Our Members Say</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Hear from those who have already joined our thriving community of I Ching practitioners.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-lg bg-card border border-border"
              >
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4 bg-accent/20 flex items-center justify-center">
                    <span className="text-lg font-medium text-accent">{testimonial.name.charAt(0)}</span>
                  </div>
                  <div>
                    <h4 className="font-medium">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{testimonial.quote}"</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 max-w-6xl text-center">
          <h2 className="text-3xl font-serif font-semibold mb-6">Ready to Join Our Community?</h2>
          <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto">
            Unlock access to our premium forum and connect with I Ching practitioners from around the world.
          </p>
          <Button 
            size="lg" 
            className="bg-accent hover:bg-accent/90 text-white font-medium px-8"
            onClick={handleGetAccess}
          >
            {isSubscribed ? "Enter Forum" : "Get Premium Access"}
          </Button>
          {!user && (
            <p className="text-sm text-muted-foreground mt-4">
              You'll need to create an account or sign in to access the forum.
            </p>
          )}
          {user && !isSubscribed && (
            <p className="text-sm text-muted-foreground mt-4">
              Premium membership required for forum access.
            </p>
          )}
        </div>
      </section>
      
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
};

const testimonials = [
  {
    name: "Sarah T.",
    title: "I Ching Practitioner",
    quote: "The forum has been invaluable for deepening my understanding of the hexagrams. The community is so supportive and insightful!"
  },
  {
    name: "Michael R.",
    title: "Spiritual Seeker",
    quote: "I've been studying the I Ching for years, but connecting with others through this forum has taken my practice to a whole new level."
  },
  {
    name: "Jennifer L.",
    title: "Meditation Teacher",
    quote: "The diverse perspectives in this community have helped me see new dimensions in my readings that I would have missed otherwise."
  }
];

export default Community;
