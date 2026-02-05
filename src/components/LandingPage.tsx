import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

const LandingPage = () => (
  <div className="min-h-screen relative overflow-hidden">
    {/* Animated background - Traditional market pattern */}
    <div className="absolute inset-0 bg-[url('/patterns/market-grid.svg')] opacity-5 animate-float" />
    
    {/* Hero Section - Asymmetric layout */}
    <section className="relative pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Floating logo animation */}
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="relative w-24 h-24 mx-auto mb-12"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-market-earth to-spice-saffron rounded-3xl rotate-45" />
          <ShoppingBag className="absolute inset-0 m-auto text-white h-12 w-12 -rotate-45" />
        </motion.div>

        {/* Hero Text - Creative typography */}
        <div className="text-center mb-16">
          <h1 className="text-6xl md:text-7xl font-bold font-messiri mb-6">
            <span className="bg-gradient-to-r from-market-earth to-spice-saffron bg-clip-text text-transparent">
              بازار
            </span>
          </h1>
          <p className="text-2xl text-charcoal/70 max-w-2xl mx-auto font-plex leading-relaxed">
            حيث تلتقي <span className="text-market-earth font-semibold">حكايات السوق</span> 
            <br />مع <span className="text-fresh-mint font-semibold">ذكاء العصر الرقمي</span>
          </p>
        </div>

        {/* Interactive Market Map */}
        <div className="relative h-96 rounded-3xl overflow-hidden border-2 border-market-earth/20">
          <div className="absolute inset-0 bg-gradient-to-br from-paper-white to-clay-light" />
          
          {/* Animated market stalls */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
            <div className="relative w-64 h-64">
              {['🛒', '🍎', '📚', '💊', '🥖', '🐔'].map((emoji, idx) => (
                <motion.div
                  key={idx}
                  className="absolute bg-white p-4 rounded-2xl shadow-xl"
                  style={{
                    left: `${Math.cos(idx * 60 * Math.PI / 180) * 100}px`,
                    top: `${Math.sin(idx * 60 * Math.PI / 180) * 100}px`,
                  }}
                  animate={{
                    y: [0, -10, 0],
                  }}
                  transition={{
                    duration: 2,
                    delay: idx * 0.2,
                    repeat: Infinity,
                  }}
                >
                  <div className="text-2xl">{emoji}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

export default LandingPage;
