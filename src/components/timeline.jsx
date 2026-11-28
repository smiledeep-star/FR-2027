
import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { rise, viewportOnce } from '../animations/variants';

const steps = [
  {
    numeral: 'I',
    date: 'NOV 30 - DEC 20',
    title: 'Registration',
    desc: 'Registration link is live. Submit your applications.',
    live: true,
  },
  {
    numeral: 'II',
    date: 'DEC 22 - 23',
    title: 'Task of Round 1',
    desc: 'First round of technical or creative assessments.',
  },
  {
    numeral: 'III',
    date: 'DEC 26 - 27',
    title: 'Task of Round 2',
    desc: 'Second phase of assessment for shortlisted candidates.',
  },
  {
    numeral: 'IV',
    date: 'DEC 30 - 31',
    title: 'Interviews',
    desc: 'One-on-one personal interviews with the panel.',
  },
];

function Stage({ step, index, nodeRef }) {
  const onLeft = index % 2 === 0;

  return (
    <li className="relative pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-16">

      {/* Medallion on the spine */}
      <span
        ref={nodeRef}
        className="absolute left-5 md:left-1/2 top-6 -translate-x-1/2 z-10"
      >
        {step.live && (
          <span className="absolute inset-0 rounded-full bg-aqua/40 animate-ping"></span>
        )}

        <span
          className={`relative w-11 h-11 rounded-full flex items-center justify-center font-heading font-bold text-sm bg-abyss border-2 ${
            step.live
              ? 'border-gold text-gold shadow-[0_0_24px_rgba(217,164,65,0.55)]'
              : 'border-storm text-foam'
          }`}
        >
          {step.numeral}
        </span>
      </span>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, x: onLeft ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewportOnce}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`relative ${onLeft ? 'md:col-start-1' : 'md:col-start-2'}`}
      >
        {/* Horizontal branch */}
        <span
          aria-hidden="true"
          className={`hidden md:block absolute top-[2.15rem] h-px w-8 bg-storm ${
            onLeft ? '-right-8' : '-left-8'
          }`}
        />

        <div
          className={`relative rounded-2xl border bg-deep/70 backdrop-blur-sm p-6 transition-colors duration-300 ${
            step.live
              ? 'border-aqua/50 shadow-[0_0_32px_rgba(63,208,212,0.14)]'
              : 'border-storm/60 hover:border-sea'
          }`}
        >
          <div className="flex items-center gap-3 mb-2">
            <p className="text-gold font-bold tracking-[0.2em] text-xs uppercase">
              {step.date}
            </p>

            {step.live && (
              <span className="text-[9px] font-bold tracking-widest text-abyss bg-gold px-1.5 py-0.5 rounded">
                LIVE NOW
              </span>
            )}
          </div>

          <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-2">
            {step.title}
          </h3>

          <p className="text-sm text-parchment/70 leading-relaxed">
            {step.desc}
          </p>

          {step.live && (
            <span className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full bg-linear-to-r from-aqua to-gold"></span>
          )}
        </div>
      </motion.div>
    </li>
  );
}

export default function RecruitmentTimeline() {
  const listRef = useRef(null);
  const liveNodeRef = useRef(null);
  const [progressHeight, setProgressHeight] = useState(0);

  // Keep the glow limited to the currently live stage.
  useEffect(() => {
    const updateProgress = () => {
      if (!listRef.current || !liveNodeRef.current) return;

      const containerRect = listRef.current.getBoundingClientRect();
      const nodeRect = liveNodeRef.current.getBoundingClientRect();

      setProgressHeight(
        nodeRect.top + nodeRect.height / 2 -
        containerRect.top
      );
    };

    updateProgress();
    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <section
      id="roadmap"
      className="relative py-24 bg-abyss overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gold/60 to-transparent"></div>

      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-sea/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">

        {/* Heading */}
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-4 font-heading tracking-wide">
            THE{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-aqua to-gold">
              HERO&apos;S
            </span>{' '}
            PATH
          </h2>

          <p className="text-parchment/60 max-w-2xl mx-auto">
            Your path to ascending Olympus and becoming part of the E-Cell Core Team.
          </p>
        </motion.div>

        {/* Vertical timeline */}
        <div ref={listRef} className="relative">

          {/* Original spine track */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 rounded-full bg-storm/50 overflow-hidden"
          >
            {/* Glow stops at the live stage */}
            <div
              className="absolute top-0 left-0 right-0 bg-linear-to-b from-aqua via-sea to-gold transition-[height] duration-700"
              style={{ height: `${progressHeight}px` }}
            />
          </div>

          <ol className="relative space-y-12 md:space-y-16">
            {steps.map((step, index) => (
              <Stage
                key={step.numeral}
                step={step}
                index={index}
                nodeRef={step.live ? liveNodeRef : null}
              />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

 
