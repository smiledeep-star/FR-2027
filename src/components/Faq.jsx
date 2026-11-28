// src/components/Faq.jsx
// "Ask Chiron": accordion FAQ. Every answer here comes from things the site already states.
// TODO: add more questions (eligibility, time commitment...) once the team confirms the answers.
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { rise, viewportOnce } from '../animations/variants';

const faqs = [
  {
    q: 'What is the FR Programme?',
    a: "It is E-Cell MANIT's recruitment process for freshers: a platform to unleash your entrepreneurial potential and become part of the team that runs E-Summit, Central India's largest entrepreneurial fest.",
  },
  {
    q: 'How do I register?',
    a: 'Hit Register Now, fill in your details, verify your email with the one-time code we send you, and submit. A Demigod ID pass appears on screen as your confirmation.',
  },
  {
    q: 'What does the selection process look like?',
    a: 'Registration, then two rounds of tasks, then one-on-one interviews with the panel. Check the Stairway to Olympus above for dates.',
  },
  {
    q: 'Why should I join E-Cell?',
    a: 'You build a network of peers, alumni and investors, gain hands-on event management experience, get access to team-only perks, and add real experience to your resume.',
  },
  {
    q: 'Who can I contact with doubts?',
    a: 'Reach out to any of the leads in the Contact section below, on Instagram, WhatsApp, LinkedIn or email.',
  },
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="relative py-24 px-4 bg-abyss overflow-hidden border-t border-gold/10">
      <div className="absolute top-1/2 left-0 w-[40%] h-[60%] bg-sea/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="container mx-auto max-w-3xl relative z-10">
        <motion.div variants={rise} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-center mb-12">
          <span className="text-gold font-bold tracking-widest uppercase text-sm mb-2 block">Questions</span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white font-heading">
            Ask <span className="text-transparent bg-clip-text bg-linear-to-r from-sea to-gold">Chiron</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            return (
              <div key={f.q} className={`rounded-xl border transition-colors duration-300 ${isOpen ? 'border-gold/50 bg-gold/5' : 'border-white/10 bg-white/5'}`}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left px-5 py-4"
                >
                  <span className={`font-heading font-bold ${isOpen ? 'text-gold' : 'text-white'}`}>{f.q}</span>
                  <ChevronDown className={`w-5 h-5 shrink-0 text-gold transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="px-5 pb-5 text-parchment/75 leading-relaxed">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
