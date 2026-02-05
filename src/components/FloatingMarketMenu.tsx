import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Store, ShoppingCart, MapPin } from 'lucide-react';

const FloatingMarketMenu = () => (
  <motion.div
    className="fixed bottom-8 left-8 z-50"
    initial={{ y: 100, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
  >
    <AnimatePresence>
      {/* Main button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-market-earth to-spice-saffron text-white shadow-2xl flex items-center justify-center"
      >
        <Plus className="h-6 w-6" />
        
        {/* Pulsing ring */}
        <span className="absolute inset-0 border-2 border-market-earth/30 rounded-2xl animate-ping" />
      </motion.button>
      
      {/* Floating options */}
      <motion.div
        className="absolute bottom-full left-0 mb-4 space-y-3"
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        {[
          { icon: Store, label: 'إضافة محل', color: 'from-fresh-mint to-green-400' },
          { icon: ShoppingCart, label: 'سلة التسوق', color: 'from-golden-sand to-amber-400' },
          { icon: MapPin, label: 'المتاجر القريبة', color: 'from-indigo-night to-blue-500' },
        ].map((item, idx) => (
          <motion.button
            key={idx}
            className={`flex items-center gap-3 bg-gradient-to-r ${item.color} text-white px-4 py-3 rounded-xl shadow-lg whitespace-nowrap`}
            whileHover={{ x: -10 }}
          >
            <item.icon className="h-5 w-5" />
            <span className="font-medium">{item.label}</span>
          </motion.button>
        ))}
      </motion.div>
    </AnimatePresence>
  </motion.div>
);

export default FloatingMarketMenu;
