import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search } from 'lucide-react';

const MarketSearch = ({ suggestions }) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  
  return (
    <motion.div
      className="relative max-w-2xl mx-auto"
      animate={isFocused ? { scale: 1.02 } : { scale: 1 }}
    >
      {/* Animated search icon */}
      <motion.div
        className="absolute right-4 top-1/2 -translate-y-1/2"
        animate={isFocused ? { rotate: 90 } : { rotate: 0 }}
      >
        <Search className="h-5 w-5 text-market-earth" />
      </motion.div>
      
      {/* Search input with gradient border */}
      <input
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        placeholder="ابحث عن منتج، محل، أو فئة..."
        className="w-full pr-12 pl-4 py-4 rounded-2xl bg-white/80 backdrop-blur-sm border-2 border-transparent bg-gradient-to-r from-white to-white focus:from-market-earth/5 focus:to-spice-saffron/5 focus:border-market-earth/30 shadow-lg focus:shadow-xl transition-all outline-none text-charcoal placeholder:text-stone"
      />
      
      {/* Live suggestions dropdown */}
      <AnimatePresence>
        {query && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 w-full bg-white rounded-2xl shadow-2xl overflow-hidden z-50"
          >
            {suggestions.map((suggestion, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="p-4 hover:bg-market-earth/5 cursor-pointer border-b border-market-earth/10 last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    suggestion.type === 'product' ? 'bg-fresh-mint/20 text-fresh-mint' :
                    suggestion.type === 'shop' ? 'bg-market-earth/20 text-market-earth' :
                    'bg-spice-saffron/20 text-spice-saffron'
                  }`}>
                    {suggestion.icon}
                  </div>
                  <div>
                    <div className="font-medium text-charcoal">
                      {suggestion.name}
                    </div>
                    <div className="text-sm text-stone">
                      {suggestion.detail}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default MarketSearch;
