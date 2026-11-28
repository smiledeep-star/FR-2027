// src/components/timeline.jsx
// STAIRWAY TO OLYMPUS: a simple timeline (horizontal on desktop, vertical on mobile).
import React from 'react';
import { motion } from 'framer-motion';
import { stagger, rise, viewportOnce } from '../animations/variants';

// TODO: update dates + details for this year's schedule.
const steps = [
  { date: 'DEC 18 - 20', title: 'Registration', desc: 'Registration link is live. Submit your applications.', live: true },
  { date: 'DEC 22 - 23', title: 'Round 1', desc: 'First round of technical or creative assessments.' },
  { date: 'DEC 24 - 25', title: 'Round 2', desc: 'Second phase of assessment for shortlisted candidates.' },
  { date: 'DEC 28 - 29', title: 'Interviews', desc: 'One-on-one personal interviews with the panel.' },
];

export default function RecruitmentTimeline() {
  return (
    <section id="roadmap" className="relative py-24 bg-abyss overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gold/60 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-tide/15 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        <motion.div variants={rise} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 font-heading tracking-wide">
            <span className="text-transparent bg-clip-text bg-linear-to-r from-sea to-gold">STAIRWAY</span> TO OLYMPUS
          </h2>
          <p className="text-parchment/60 max-w-lg mx-auto">Your path to becoming part of the E-Cell core team.</p>
        </motion.div>

        <motion.ol
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative grid gap-10 md:grid-cols-4 md:gap-6"
        >
          {/* connector line: vertical on mobile, horizontal on desktop */}
          <span aria-hidden="true" className="absolute left-[21px] top-2 bottom-2 w-px bg-gold/30 md:hidden"></span>
          <span aria-hidden="true" className="hidden md:block absolute top-[21px] left-[12.5%] right-[12.5%] h-px bg-gold/30"></span>

          {steps.map((s, i) => (
            <motion.li key={s.title} variants={rise} className="relative flex gap-5 md:flex-col md:items-center md:text-center">
              <span
                className={`relative z-10 shrink-0 w-11 h-11 rounded-full border-2 flex items-center justify-center font-heading font-bold bg-abyss ${
                  s.live ? 'border-gold text-gold shadow-[0_0_20px_rgba(255,183,3,0.55)]' : 'border-gold/40 text-parchment/70'
                }`}
              >
                {i + 1}
              </span>
              <div className="md:mt-5">
                <p className="text-gold font-bold tracking-[0.2em] text-xs uppercase mb-1">
                  {s.date}
                  {s.live && <span className="ml-2 align-middle text-[9px] font-bold tracking-widest text-abyss bg-gold px-1.5 py-0.5 rounded">LIVE NOW</span>}
                </p>
                <h3 className="font-heading text-xl font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm text-parchment/70 leading-relaxed max-w-xs md:mx-auto">{s.desc}</p>
              </div>
            </motion.li>
          ))}
        </motion.ol>
      </div>
    </section>
  );
}
