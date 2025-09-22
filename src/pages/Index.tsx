import React from 'react';
import { motion } from 'framer-motion';
import ConsultationForm from '@/components/iching/ConsultationForm';

const Index = () => {
  return <div className="min-h-screen flex items-center">
      <div className="page-container mt-[50px] py-[6px] my-[30px]">
        <motion.div initial={{
        opacity: 0,
        y: 20
      }} animate={{
        opacity: 1,
        y: 0
      }} transition={{
        duration: 0.6
      }} className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-5xl font-sans mb-6 font-semibold sm:text-6xl">
            <span className="text-accent text-6xl font-semibold">I Ching</span> Oracle
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Consult the ancient Chinese Book of Changes for wisdom and guidance.
            Cast the coins and receive insights from this 3000-year-old oracle.
          </p>
        </motion.div>
        
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} transition={{
        delay: 0.3,
        duration: 0.6
      }}>
          <ConsultationForm />
        </motion.div>
      </div>
    </div>;
};

export default Index;
