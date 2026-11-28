// src/components/about.jsx
import React from 'react';
import { motion } from 'framer-motion';
import WhyFR from './WhyFR';
import { stagger, rise, viewportOnce } from '../animations/variants';

export default function About() {
  return (
    <div id="continuous_bgd" className="relative z-10 bg-abyss">

      {/* SECTION 1: ABOUT US */}
      <section id="about-us" className="py-20 container mx-auto px-6 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(142,202,230,0.12)_1px,transparent_0)] bg-size-[32px_32px] pointer-events-none"></div>

        <motion.h2
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="text-4xl md:text-5xl font-extrabold text-center mb-12 font-heading"
        >
          <span className="border-b-4 border-gold pb-2">About Us</span>
        </motion.h2>

        {/* Three paragraphs, centred and full width (no side column) */}
        <motion.div
          variants={stagger(0.2)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative max-w-4xl mx-auto space-y-6 text-parchment/80 text-lg leading-relaxed text-center"
        >
          <motion.p variants={rise}>
            <strong className="text-white text-xl">Entrepreneurship Cell NIT-Bhopal (MANIT)</strong> is a voluntary, organisation that works to create a strong entrepreneurial environment and a vibrant startup culture among the youth community.
          </motion.p>
          <motion.p variants={rise}>
            We host a dynamic array of events under Central India’s largest entrepreneurial fest, <span className="font-semibold text-gold">E-Summit</span>. These events include <span className="font-semibold text-gold">Startup Expo, IPL Auction Simulation, Business Plan Competition, Keynote Sessions, Stock Trading Simulation</span> and more. In addition, our podcast series, <span className="font-semibold text-gold">Pe-Charcha</span> features industry leaders, venture capitalists, alumni founders and investors. Through these conversations, we share insights that guide and inspire future entrepreneurs.
          </motion.p>
          <motion.p variants={rise}>
            Furthermore, our strong network of alumni and sponsors helps us expand our reach every year and continue to ignite ambition and make things happen.
          </motion.p>
        </motion.div>
      </section>

      {/* SECTION 2: WHY FR? */}
      <WhyFR />
    </div>
  );
}
