import React from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import Image from 'next/image';

const ProductCard = ({ product }) => (
  <motion.div
    className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
    whileHover={{ y: -8 }}
  >
    {/* Hover effect layer */}
    <div className="absolute inset-0 bg-gradient-to-t from-market-earth/0 via-market-earth/5 to-market-earth/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    
    {/* Image with zoom effect */}
    <div className="relative h-48 overflow-hidden">
      <Image
        src={product.image}
        alt={product.name}
        fill
        className="object-cover group-hover:scale-110 transition-transform duration-700"
      />
      
      {/* Quick actions overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
        <div className="flex gap-2 w-full">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="flex-1 bg-white/90 text-market-earth py-2 rounded-lg text-sm font-medium"
          >
            عرض سريع
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 bg-white/90 rounded-lg"
          >
            <Heart className="h-4 w-4 text-market-earth" />
          </motion.button>
        </div>
      </div>
    </div>
    
    {/* Content with staggered animation */}
    <div className="p-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <h3 className="font-bold text-charcoal line-clamp-1 mb-1">
          {product.name}
        </h3>
        <p className="text-sm text-stone line-clamp-2 mb-3">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-market-earth">
              {product.price} ج.م
            </span>
            {product.originalPrice && (
              <span className="text-sm text-stone line-through">
                {product.originalPrice} ج.م
              </span>
            )}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="p-2 bg-market-earth/10 text-market-earth rounded-lg hover:bg-market-earth/20 transition-colors"
          >
            <ShoppingCart className="h-5 w-5" />
          </motion.button>
        </div>
      </motion.div>
    </div>
    
    {/* Rating stars animation */}
    <div className="absolute top-4 right-4">
      <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: i * 0.1 }}
          >
            <Star
              className={`h-3 w-3 ${
                i < product.rating
                  ? 'text-golden-sand fill-current'
                  : 'text-gray-300'
              }`}
            />
          </motion.div>
        ))}
      </div>
    </div>
  </motion.div>
);

export default ProductCard;
