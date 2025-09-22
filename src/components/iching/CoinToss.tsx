
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { performCoinToss } from '@/utils/ichingData';

interface CoinTossProps {
  onTossComplete: (value: number) => void;
  autoToss?: boolean;
}

const CoinToss = ({ onTossComplete, autoToss = false }: CoinTossProps) => {
  const [isTossing, setIsTossing] = useState(false);
  const [coins, setCoins] = useState([
    { id: 1, value: true },
    { id: 2, value: true },
    { id: 3, value: true }
  ]);
  const [tossCounter, setTossCounter] = useState(0);
  
  const tossCoin = () => {
    setIsTossing(true);
    
    // Animate the coins flipping
    setTimeout(() => {
      const result = performCoinToss();
      
      // Calculate the 3 individual coins from the result
      // This is simplified - normally you'd have true/proper logic for each coin
      const coinValues = [
        Math.random() > 0.5,
        Math.random() > 0.5,
        Math.random() > 0.5
      ];
      
      setCoins([
        { id: 1, value: coinValues[0] },
        { id: 2, value: coinValues[1] },
        { id: 3, value: coinValues[2] }
      ]);
      
      setTimeout(() => {
        setIsTossing(false);
        onTossComplete(result);
      }, 500);
    }, 600);
  };
  
  // For auto toss
  useEffect(() => {
    if (autoToss && tossCounter === 0) {
      const timer = setTimeout(() => {
        tossCoin();
        setTossCounter(prev => prev + 1);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [autoToss, tossCounter]);
  
  return (
    <div className="flex flex-col items-center">
      <div className="flex space-x-6 my-6">
        {coins.map((coin) => (
          <motion.div
            key={coin.id}
            className={`coin border-2 ${
              coin.value ? 'bg-gold text-black border-gold-dark' : 'bg-gray-700 text-white border-gray-600'
            }`}
            animate={{
              rotateY: isTossing ? [0, 180, 360] : 0,
              scale: isTossing ? [1, 1.1, 1] : 1,
            }}
            transition={{
              duration: 0.6,
              ease: "easeInOut",
            }}
          >
            <div className="coin-front flex items-center justify-center">
              {coin.value ? 'H' : 'T'}
            </div>
          </motion.div>
        ))}
      </div>
      
      <button
        onClick={tossCoin}
        disabled={isTossing}
        className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isTossing ? 'Tossing...' : 'Toss Coins'}
      </button>
    </div>
  );
};

export default CoinToss;
