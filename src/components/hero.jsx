// src/components/hero.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, Zap, Anchor, Compass } from 'lucide-react';
import Trident from './Trident';
import Riptide from './Riptide';
import { stagger, rise } from '../animations/variants';

export default function Hero({ onNavigate, ready = true }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  // Mouse parallax (same logic as before)
  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth) * 20;
      const y = (e.clientY / window.innerHeight) * 20;
      setOffset({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToRegistration = () => {
    const element = document.getElementById('registration-area') || document.getElementById('about-us');
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero-section" className="relative min-h-screen flex flex-col items-center justify-center pt-20 overflow-hidden bg-abyss">

      {/* --- BACKGROUND LAYERS --- */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,183,3,0.06),transparent_60%)]"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-deep/60 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-camp/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute top-[20%] right-[20%] w-[30%] h-[30%] bg-sea/10 rounded-full blur-[100px]"></div>
      </div>

      {/* --- CONTENT --- */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center flex flex-col items-center justify-center h-full">

        {/* Floating Trident (replaces crewmate) */}
        <div
          className="absolute -top-28 right-8 md:top-20 md:left-20 md:right-auto animate-float-slow z-0 opacity-60 md:opacity-90"
          style={{ transform: `translate(${offset.x * -2}px, ${offset.y * -2}px)` }}
        >
          <div className="relative w-14 h-32 md:w-20 md:h-44 rotate-12">
            <Trident className="w-full h-full" />
          </div>
        </div>

        {/* Master scale wrapper (tweak scale-[..] to resize everything) */}
        <motion.div
          variants={stagger(0.15, 0.1)}
          initial="hidden"
          animate={ready ? 'show' : 'hidden'}
          className="w-full transform scale-[0.90] md:scale-[0.80] origin-center"
        >
          {/* Main Typography */}
          <div className="relative mb-6" style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}>
            <motion.div variants={rise} className="inline-flex items-center gap-2 mb-2 md:mb-4 px-3 md:px-4 py-1 rounded-full bg-white/5 border border-gold/30 backdrop-blur-sm">
              <Compass size={12} className="text-gold animate-spin-slow md:w-[14px] md:h-[14px]" />
              <span className="text-[10px] md:text-xs text-parchment/80 tracking-[0.2em] font-bold uppercase">The Oracle Has Spoken</span>
            </motion.div>

            <motion.h1
              variants={rise}
              className="text-3xl md:text-7xl font-bold font-heading tracking-wide text-transparent bg-clip-text bg-linear-to-br from-white via-foam to-sea drop-shadow-[0_5px_15px_rgba(0,180,216,0.25)] leading-tight"
            >
              Freshers<br className="md:hidden" /> Representative
            </motion.h1>

            <motion.div variants={rise} className="relative inline-block mt-2">
              <h2 className="text-4xl sm:text-5xl md:text-9xl font-black font-heading text-gold-shine animate-gradient-xy animate-lightning tracking-wider relative z-10">
                PROGRAMME
              </h2>
              <div className="absolute inset-0 blur-[40px] bg-gold/25 z-0"></div>
            </motion.div>
          </div>

          {/* Subtitle */}
          <motion.div variants={rise} className="max-w-2xl mx-auto mb-8 md:mb-12">
            <div className="h-px w-16 md:w-24 bg-linear-to-r from-transparent via-gold to-transparent mx-auto mb-4 md:mb-6"></div>
            <p className="text-sm md:text-2xl text-parchment/85 font-medium tracking-wide leading-relaxed px-2">
              A platform to unleash your <br className="hidden md:block" />
              <span className="text-white font-bold bg-linear-to-r from-gold/25 to-transparent px-2 py-1 rounded border-l-2 border-gold whitespace-nowrap md:whitespace-normal">entrepreneurial potential</span>
            </p>
          </motion.div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
          transition={{ delay: 0.9, type: 'spring', stiffness: 140, damping: 12 }}
          className="relative group inline-block animate-bounce-subtle"
        >
          <div className="absolute -inset-1 bg-linear-to-r from-sea via-gold to-sea rounded-full blur opacity-60 group-hover:opacity-100 transition duration-500 bg-[length:200%_auto] animate-gradient-xy"></div>
          <button
            onClick={() => onNavigate('register')}
            className="relative px-8 py-3 md:px-10 md:py-5 bg-abyss rounded-full leading-none flex items-center gap-3 md:gap-4 transition-all duration-200 group-hover:scale-[1.02] border border-gold/30 overflow-hidden"
          >
            <div className="absolute inset-0 bg-linear-to-r from-white/0 via-white/10 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>

            <div className="flex flex-col items-start">
              <span className="text-white font-bold tracking-widest text-base md:text-xl font-heading">REGISTER NOW</span>
              <span className="text-[8px] md:text-[10px] text-gold tracking-[0.2em] uppercase">Claim Your Cabin</span>
            </div>
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-linear-to-br from-gold to-camp flex items-center justify-center group-hover:rotate-12 group-hover:scale-110 transition-transform duration-300 shadow-[0_0_15px_rgba(255,183,3,0.6)]">
              <Riptide className="w-6 h-6 md:w-7 md:h-7" />
            </div>
          </button>
        </motion.div>

        {/* Subtle floating icons */}
        <div className="absolute bottom-24 left-10 text-white/10 animate-spin-slow hidden md:block">
          <Anchor size={64} />
        </div>
        <div className="absolute top-40 right-10 text-white/10 animate-pulse hidden md:block">
          <Zap size={48} />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-60 hover:opacity-100 transition-opacity cursor-pointer z-10" onClick={scrollToRegistration}>
        <ChevronDown size={20} className="text-white md:w-6 md:h-6" />
      </div>
    </section>
  );
}
