import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import GlitchText from './GlitchText';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 px-6 min-h-screen flex items-center overflow-hidden justify-center text-center circuit-grid">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/20 blur-[150px] rounded-full pointer-events-none -z-10 animate-pulse-slow" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto relative z-30 flex flex-col items-center">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 100, damping: 20 }}
        >
          <div className="inline-block px-4 py-2 border border-primary/30 bg-black/50 backdrop-blur-sm text-primary text-sm font-mono mb-6 tracking-[0.2em] uppercase box-shadow-glow">
            // SYSTEM ONLINE
          </div>

          <h1 className="text-5xl lg:text-8xl font-black leading-[1.1] mb-8 text-white tracking-tight">
            <GlitchText text="DOMINATING THE" /> <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">DIGITAL ERA</span>
            <span className="text-primary animate-pulse ml-2">_</span>
          </h1>

          <p className="text-xl lg:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto font-medium leading-relaxed font-mono uppercase tracking-wide">
            Digital Expert Marketers with Organized Network Solutions
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="retro-btn px-10 py-4 text-lg">
              <span className="relative z-10 flex items-center justify-center gap-2">
                Connect Now <ArrowUpRight className="w-5 h-5" />
              </span>
            </button>
            <button className="px-10 py-4 border-2 border-white/20 text-white font-bold uppercase tracking-wider hover:bg-white/10 transition-colors">
              Our Vision
            </button>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
