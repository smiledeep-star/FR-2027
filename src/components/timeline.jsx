
import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import { rise, viewportOnce } from '../animations/variants';

const steps = [
  {
    date: 'NOV 30 - DEC 20',
    title: 'Registration Period',
    desc: 'Registration link is live. Submit your applications.',
    active: true,
    icon: '◉',
  },
  {
    date: 'DEC 22 - 23',
    title: 'Task of Round 1',
    desc: 'First round of technical or creative assessments.',
    icon: '◷',
  },
  {
    date: 'DEC 26 - 27',
    title: 'Task of Round 2',
    desc: 'Second phase of assessment for shortlisted candidates.',
    icon: '◷',
  },
  {
    date: 'DEC 30 - 31',
    title: 'Interviews',
    desc: 'One-on-one personal interviews with the panel.',
    icon: '✧',
  },
];

function TimelineCard({ step, index, side }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.65, delay: 0.08 }}
      className={`relative w-full rounded-2xl border p-6 md:p-8 transition-all duration-300 ${
        step.active
          ? 'bg-[#06101f] border-cyan-500/60 shadow-[0_12px_35px_rgba(0,190,220,0.10)]'
          : 'bg-[#11101d] border-white/10 hover:border-cyan-500/30'
      }`}
    >
      <div className="flex justify-between items-center mb-3">
        <p
          className={`font-bold tracking-[0.16em] text-sm ${
            step.active ? 'text-cyan-400' : 'text-gray-500'
          }`}
        >
          {step.date}
        </p>

        <span
          className={`text-xl ${
            step.active ? 'text-cyan-400' : 'text-gray-600'
          }`}
        >
          {step.icon}
        </span>
      </div>

      <h3
        className={`font-heading text-xl md:text-2xl font-bold mb-4 ${
          step.active ? 'text-white' : 'text-gray-300'
        }`}
      >
        {step.title}
      </h3>

      <p
        className={`text-sm md:text-base leading-relaxed ${
          step.active ? 'text-gray-400' : 'text-gray-500'
        }`}
      >
        {step.desc}
      </p>

      {step.active && (
        <div className="absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-gradient-to-r from-cyan-400 to-blue-500" />
      )}
    </motion.div>
  );
}

export default function RecruitmentTimeline() {
  const listRef = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 70%', 'end 60%'],
  });

  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="roadmap"
      className="relative py-24 md:py-28 bg-[#050510] overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-white/10" />

      {/* Background glow */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 md:px-10 relative z-10">

        {/* Heading */}
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="text-center mb-20"
        >
          <h2 className="font-heading text-4xl md:text-6xl font-extrabold tracking-wide text-white">
            THE{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              HERO'S
            </span>{' '}
            PATH
          </h2>

          <p className="text-gray-400 mt-5 text-sm md:text-lg max-w-2xl mx-auto leading-relaxed">
            Your path to ascending Olympus and becoming part of the E-Cell Core Team.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={listRef} className="relative max-w-6xl mx-auto">

          {/* Vertical spine */}
          <div
            className="absolute left-[21px] md:left-1/2 top-0 bottom-0 w-[4px] -translate-x-1/2 rounded-full bg-white/10 overflow-hidden"
            aria-hidden="true"
          >
            <motion.div
              style={{
                scaleY: reduce ? 1 : fill,
                transformOrigin: 'top',
              }}
              className="absolute inset-0 bg-gradient-to-b from-cyan-400 via-purple-500 to-blue-500"
            />
          </div>

          <div className="space-y-16 md:space-y-20">
            {steps.map((step, index) => {
              const left = index % 2 === 0;

              return (
                <div
                  key={step.title}
                  className="relative grid grid-cols-[44px_minmax(0,1fr)] md:grid-cols-[1fr_64px_1fr] gap-5 md:gap-0 items-center"
                >
                  {/* Glowing node */}
                  <div className="absolute left-[21px] md:left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                    <div
                      className={`w-14 h-14 rounded-full flex items-center justify-center border-[5px] bg-[#050510] ${
                        step.active
                          ? 'border-cyan-400 shadow-[0_0_25px_rgba(0,220,255,0.45)]'
                          : 'border-gray-700'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full ${
                          step.active ? 'bg-cyan-400' : 'bg-gray-600'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Left card */}
                  <div className={`hidden md:flex ${left ? 'justify-end pr-12' : ''}`}>
                    {left && (
                      <TimelineCard
                        step={step}
                        index={index}
                        side="left"
                      />
                    )}
                  </div>

                  {/* Center column */}
                  <div className="hidden md:block" />

                  {/* Right card / mobile card */}
                  <div className={`min-w-0 ${left ? 'md:col-start-3 md:pl-12' : 'md:col-start-1 md:row-start-1 md:pr-12'}`}>
                    <div className="md:hidden">
                      <TimelineCard step={step} index={index} side="left" />
                    </div>

                    {!left && (
                      <div className="hidden md:block">
                        <TimelineCard step={step} index={index} side="right" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

