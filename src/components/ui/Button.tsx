import React from 'react';
import { motion } from 'framer-motion';

export const Button = {
  Primary: ({ children, ...props }) => (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="bg-gradient-to-r from-market-earth to-spice-saffron text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
      {...props}
    >
      {children}
    </motion.button>
  ),
  
  Secondary: ({ children, ...props }) => (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="border-2 border-market-earth text-market-earth px-8 py-4 rounded-2xl font-bold text-lg hover:bg-market-earth/5 transition-colors"
      {...props}
    >
      {children}
    </motion.button>
  ),
  
  Gradient: ({ children, gradient, ...props }) => (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`bg-gradient-to-r ${gradient} text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-all`}
      {...props}
    >
      {children}
    </motion.button>
  ),
};
