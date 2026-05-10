import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Server, ShieldCheck, Zap } from 'lucide-react';
// Maan ke chal rahe hain ki tune 'image_5.png' ko 'public' folder me daal diya hai.
import desertBg from '../assets/hero.webp'; 

const Hero = () => {
  return (
    // Outer section covers the full viewport min-height
    <section className="relative min-h-[98vh] flex flex-col items-center justify-center pt-32 pb-24 text-center overflow-hidden bg-white">
      
      {/* Background Image Container - Behind everything */}
      <div className="absolute inset-0 z-0 w-full h-full pointer-events-none">
        {/* The painting is inserted here */}
        <img 
          src={desertBg} 
          alt="Earthy Desert Landscape Painting" 
          className="w-full h-full object-cover object-top opacity-95" 
        />
        
        {/* White Fade to solid background - Matches the effect in reference */}
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-white via-white/80 to-transparent" />
      </div>

      {/* Main Content Area - Properly layered above the background */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 flex flex-col items-center">
        
        {/* Top Status Badge (Pill dark) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-8"
        >
          
        </motion.div>

        {/* Main Heading - Matches AINative tone from previous discussion */}
        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-[3rem] md:text-[5.5rem] font-medium text-[#111111] tracking-tighter leading-[1.0] max-w-4xl"
        >
          Secure APIs for<br />
          enterprise AI routing
        </motion.h1>

        {/* Subheading - Technical & Honest, expanded as requested */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 text-lg md:text-xl text-[#444444] max-w-3xl leading-relaxed font-medium"
        >
          AINative Systems provides an operational deployment stack. We handle 
          endpoints security, token management, and active audit logging, so your 
          engineering team integrates AI models without infrastructure overhead.
        </motion.p>

        {/* Call to Action Buttons - Pill style, Clickable Links */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <Link 
            to="/request-access"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-[#111111] text-white text-base font-medium hover:bg-black transition-colors shadow-lg hover:shadow-xl"
          >
            Request Beta Access
          </Link>
          <Link 
            to="/docs"
            className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-transparent text-[#111111] text-base font-medium hover:bg-black/5 transition-colors border border-black/10"
          >
            Read the Docs
          </Link>
        </motion.div>


      </div>
    </section>
  );
};

export default Hero;