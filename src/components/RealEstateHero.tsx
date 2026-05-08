'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Search, MapPin } from 'lucide-react';

const RealEstateHero = () => {
  return (
    <section className="relative h-[90vh] md:h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Modern luxury apartment interior in Jabalpur"
          fill
          className="object-cover scale-105 animate-slow-zoom"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-bold text-white mb-6 tracking-tight leading-[1.1] drop-shadow-2xl">
            Find Your <span className="text-indigo-400">Dream Home</span> <br className="hidden md:block" /> in Jabalpur.
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto font-light tracking-wide">
            Discover premium properties in the heart of the marble city. From luxury penthouses to cozy family homes.
          </p>
        </motion.div>

        {/* Search Box with Glassmorphism */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="w-full max-w-3xl p-2 md:p-3 backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
        >
          <div className="flex flex-col md:flex-row gap-2">
            <div className="relative flex-1 group">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none text-white/50 group-focus-within:text-indigo-400 transition-colors">
                <MapPin size={22} />
              </div>
              <input
                type="text"
                placeholder="Enter location or BHK..."
                className="w-full pl-14 pr-6 py-5 bg-white/5 text-white placeholder:text-white/40 border border-white/5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all duration-300 text-lg"
              />
            </div>
            <button className="md:w-auto w-full px-10 py-5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-indigo-600/30 active:scale-[0.98] flex items-center justify-center gap-3 group">
              <Search size={22} className="group-hover:scale-110 transition-transform" />
              <span className="text-lg">Search</span>
            </button>
          </div>
        </motion.div>

        {/* Stats / Trust Badges (Optional but adds to premium feel) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-16 flex flex-wrap justify-center gap-8 md:gap-16 text-white/60"
        >
          <div className="flex flex-col items-center">
            <span className="text-2xl font-semibold text-white">500+</span>
            <span className="text-sm uppercase tracking-widest">Properties</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-semibold text-white">1.2k+</span>
            <span className="text-sm uppercase tracking-widest">Happy Clients</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-2xl font-semibold text-white">15+</span>
            <span className="text-sm uppercase tracking-widest">Years Exp.</span>
          </div>
        </motion.div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10 opacity-50" />
    </section>
  );
};

export default RealEstateHero;
