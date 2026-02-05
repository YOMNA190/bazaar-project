import React from 'react';
import { motion } from 'framer-motion';

export const Card = {
  Market: ({ children, className, ...props }) => (
    <motion.div
      whileHover={{ y: -4 }}
      className={`bg-white rounded-3xl shadow-lg hover:shadow-2xl border border-market-earth/10 overflow-hidden ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  ),
  
  Gradient: ({ children, gradient, className, ...props }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`bg-gradient-to-br ${gradient} rounded-3xl shadow-xl text-white p-8 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  ),
  
  Glass: ({ children, className, ...props }) => (
    <motion.div
      whileHover={{ backdropFilter: 'blur(20px)' }}
      className={`bg-white/80 backdrop-blur-lg border border-white/20 rounded-3xl shadow-lg ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  ),
};
