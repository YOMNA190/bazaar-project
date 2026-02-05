import React from 'react';
import { motion } from 'framer-motion';

const MarketLoader = () => (
  <div className="flex items-center justify-center min-h-[200px]">
    <div className="relative w-20 h-20">
      {/* Rotating market stall */}
      <motion.div
        className="absolute inset-0 border-4 border-t-market-earth border-r-spice-saffron border-b-fresh-mint border-l-golden-sand rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Floating products */}
      {['🍎', '🥖', '📚'].map((emoji, idx) => (
        <motion.div
          key={idx}
          className="absolute text-2xl"
          style={{
            left: `${Math.cos(idx * 120 * Math.PI / 180) * 30 + 20}px`,
            top: `${Math.sin(idx * 120 * Math.PI / 180) * 30 + 20}px`,
          }}
          animate={{
            y: [0, -10, 0],
          }}
          transition={{
            duration: 1,
            delay: idx * 0.2,
            repeat: Infinity,
          }}
        >
          {emoji}
        </motion.div>
      ))}
    </div>
  </div>
);

export default MarketLoader;
