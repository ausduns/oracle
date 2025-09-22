
import React from 'react';
import { motion } from 'framer-motion';
import ConsultationForm from '@/components/iching/ConsultationForm';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="page-container mt-[50px] py-[6px] my-[30px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <h1 className="text-5xl font-sans mb-6 font-semibold sm:text-6xl">
            <span className="text-accent text-6xl font-semibold">I Ching</span> Oracle
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Consult the ancient Chinese Book of Changes for wisdom and guidance.
            Cast the coins and receive insights from this 3000-year-old oracle.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <ConsultationForm />
        </motion.div>
      </div>

      {/* Features Section */}
      <section className="py-20 bg-accent/5">
        <div className="container">
          <h2 className="text-4xl font-semibold text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="p-6 rounded-lg bg-background border"
              >
                <feature.icon className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container text-center">
          <h2 className="text-4xl font-semibold mb-6">Begin Your Journey</h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Start exploring the wisdom of the I Ching today. Join our community and
            unlock premium features to deepen your understanding.
          </p>
          <Button size="lg" className="font-semibold">
            Get Started <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>
    </div>
  );
};

const features = [
  {
    title: "Virtual Coin Toss",
    description: "Cast the I Ching coins virtually with our authentic simulation.",
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <circle cx="12" cy="12" r="10" strokeWidth="2"/>
        <path strokeWidth="2" d="M12 6v12M6 12h12"/>
      </svg>
    ),
  },
  {
    title: "Detailed Readings",
    description: "Receive comprehensive interpretations and insights for your queries.",
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
      </svg>
    ),
  },
  {
    title: "Save & Review",
    description: "Store your readings and track your journey of self-discovery.",
    icon: ({ className }: { className?: string }) => (
      <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"/>
      </svg>
    ),
  },
];

export default Landing;
