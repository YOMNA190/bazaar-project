import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ArrowLeft } from 'lucide-react';
import Image from 'next/image';

const Cart = ({ cartItems, setStep, isOpen }) => {
  return (
    <div className="min-h-screen bg-paper-white/50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              key="cart"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="bg-white rounded-3xl shadow-xl overflow-hidden"
            >
              {/* Cart items with swipe to delete */}
              <div className="p-8">
                <h2 className="text-3xl font-bold font-messiri text-charcoal mb-8">
                  سلة التسوق
                </h2>
                
                <div className="space-y-6">
                  {cartItems.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      className="flex items-center gap-6 p-4 rounded-2xl bg-gradient-to-r from-white to-clay-light/10 border border-market-earth/10"
                    >
                      {/* Product image */}
                      <div className="relative w-24 h-24 rounded-2xl overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      
                      {/* Product details */}
                      <div className="flex-1">
                        <h3 className="font-bold text-lg text-charcoal mb-1">
                          {item.name}
                        </h3>
                        <p className="text-stone text-sm mb-2">
                          {item.shop}
                        </p>
                        <div className="flex items-center gap-4">
                          {/* Quantity adjuster */}
                          <div className="flex items-center gap-2 bg-market-earth/5 rounded-full px-3 py-1">
                            <button className="text-market-earth hover:text-market-earth/70">
                              <Minus className="h-4 w-4" />
                            </button>
                            <span className="font-medium">{item.quantity}</span>
                            <button className="text-market-earth hover:text-market-earth/70">
                              <Plus className="h-4 w-4" />
                            </button>
                          </div>
                          
                          {/* Price */}
                          <span className="font-bold text-market-earth">
                            {item.price * item.quantity} ج.م
                          </span>
                        </div>
                      </div>
                      
                      {/* Delete button with confirmation */}
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                      >
                        <Trash2 className="h-5 w-5" />
                      </motion.button>
                    </motion.div>
                  ))}
                </div>
                
                {/* Order summary */}
                <div className="mt-8 pt-8 border-t border-market-earth/10">
                  <div className="space-y-4">
                    {[
                      { label: 'المجموع', value: '150 ج.م' },
                      { label: 'التوصيل', value: '15 ج.م' },
                      { label: 'الخصم', value: '-20 ج.م', color: 'text-fresh-mint' },
                    ].map((item) => (
                      <div key={item.label} className="flex justify-between">
                        <span className="text-stone">{item.label}</span>
                        <span className={`font-medium ${item.color || 'text-charcoal'}`}>
                          {item.value}
                        </span>
                      </div>
                    ))}
                    
                    <div className="flex justify-between pt-4 border-t border-market-earth/10">
                      <span className="text-lg font-bold text-charcoal">الإجمالي</span>
                      <span className="text-2xl font-bold text-market-earth">
                        145 ج.م
                      </span>
                    </div>
                  </div>
                  
                  {/* Next step button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setStep(2)}
                    className="w-full mt-8 bg-gradient-to-r from-market-earth to-spice-saffron text-white py-4 rounded-2xl text-lg font-bold flex items-center justify-center gap-3"
                  >
                    <ArrowLeft className="h-5 w-5" />
                    الانتقال للتوصيل
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Cart;
