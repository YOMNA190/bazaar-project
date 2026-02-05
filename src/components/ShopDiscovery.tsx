import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, Verified, ShoppingBag, Heart } from 'lucide-react';
import Image from 'next/image';

const ShopDiscovery = ({ categories, shops }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-paper-white to-clay-light/30">
      {/* Sticky category bar with morphing animation */}
      <div className="sticky top-0 z-40 bg-white/80 backdrop-blur-lg border-b border-market-earth/10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex overflow-x-auto space-x-6 rtl:space-x-reverse scrollbar-hide">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-full whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-market-earth to-spice-saffron text-white shadow-lg'
                    : 'bg-white text-charcoal hover:bg-market-earth/10'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{category.icon}</span>
                  <span className="font-medium">{category.name}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Dynamic shop grid with staggered animation */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {shops.map((shop, idx) => (
            <motion.div
              key={shop.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group"
            >
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
                {/* Shop image with gradient overlay */}
                <div className="relative h-56 overflow-hidden">
                  <Image
                    src={shop.image}
                    alt={shop.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  
                  {/* Floating verification badge */}
                  {shop.verified && (
                    <div className="absolute top-4 left-4">
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="bg-gradient-to-r from-fresh-mint to-green-400 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1"
                      >
                        <Verified className="h-4 w-4" />
                        موثّق
                      </motion.div>
                    </div>
                  )}
                </div>

                {/* Shop info with creative layout */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-charcoal mb-1">
                        {shop.name}
                      </h3>
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < shop.rating
                                ? 'text-golden-sand fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-sm text-stone">
                          ({shop.reviews})
                        </span>
                      </div>
                    </div>
                    
                    {/* Distance indicator */}
                    <div className="bg-market-earth/10 text-market-earth px-3 py-1 rounded-full text-sm">
                      {shop.distance} كم
                    </div>
                  </div>

                  {/* Interactive action buttons */}
                  <div className="flex gap-3">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex-1 bg-gradient-to-r from-market-earth to-spice-saffron text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2"
                    >
                      <ShoppingBag className="h-5 w-5" />
                      زيارة المتجر
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="p-3 border border-market-earth/20 rounded-xl hover:bg-market-earth/5 transition-colors"
                    >
                      <Heart className="h-5 w-5 text-market-earth" />
                    </motion.button>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-market-earth/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="text-white">
                    <p className="text-sm opacity-90 line-clamp-2">
                      {shop.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ShopDiscovery;
