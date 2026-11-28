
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
    numeral: 'I',
    date: 'NOV 30 - DEC 20',
    title: 'Registration',
    desc: 'Your journey begins here. Submit your application and take the first step towards the E-Cell core team.',
  },
  {
    numeral: 'II',
    date: 'DEC 22 - 23',
    title: 'Task Round 1',
    desc: 'Put your skills to the test in the first round of tasks and showcase your creativity.',
  },
  {
    numeral: 'III',
    date: 'DEC 26 - 27',
    title: 'Task Round 2',
    desc: 'Take on the next challenge and demonstrate your ability to turn ideas into action.',
  },
  {
    numeral: 'IV',
    date: 'DEC 30 - 31',
    title: 'Interviews',
    desc: 'The final step. Meet the panel and share your vision, ideas and enthusiasm.',
  },
];

function Stage({ step, index }) {
  const onLeft = index % 2 === 0;

  return (
    <li className="relative grid grid-cols-[44px_minmax(0,1fr)] md:grid-cols-[1fr_64px_1fr] gap-5 md:gap-0">

      {/* Number on the vertical spine */}
      <div className="absolute left-[21px] md:left-1/2 top-5 -translate-x-1/2 z-20">
        <span className="relative w-11 h-11 rounded-full flex items-center justify-center bg-abyss border-2 border-gold text-gold font-heading font-bold text-base shadow-[0_0_20px_rgba(255,183,3,0.25)]">
          {step.numeral}
        </span>
      </div>

      {/* Left side */}
      <div className={`hidden md:flex items-center ${onLeft ? 'justify-end pr-10' : ''}`}>
        {onLeft && (
          <StageCard step={step} align="right" />
        )}
      </div>

      {/* Central spine space */}
      <div className="hidden md:block" />

      {/* Right side / mobile card */}
      <div className={`min-w-0 ${onLeft ? 'md:col-start-3 md:pl-10' : 'md:col-start-1 md:row-start-1 md:pr-10 md:flex md:justify-end'}`}>
        <div className="md:hidden">
          <StageCard step={step} align="left" />
        </div>

        {!onLeft && (
          <div className="hidden md:block">
            <StageCard step={step} align="left" />
          </div>
        )}
      </div>

    </li>
  );
}

function StageCard({ step, align }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`relative w-full max-w-md rounded-2xl border border-white/10 bg-deep/70 backdrop-blur-md p-6 shadow-xl hover:border-gold/50 transition-colors duration-300 ${
        align === 'right' ? 'md:text-right' : 'text-left'
      }`}
    >
      <p className="text-gold font-bold tracking-[0.18em] text-xs uppercase mb-3">
        {step.date}
      </p>

      <h3 className="font-heading text-xl md:text-2xl font-bold text-white mb-3">
        {step.title}
      </h3>

      <p className="text-sm md:text-base text-parchment/70 leading-relaxed">
        {step.desc}
      </p>

      <div className={`absolute bottom-0 ${align === 'right' ? 'md:left-6' : 'left-6'} right-6 h-0.5 bg-linear-to-r from-sea to-gold rounded-full`} />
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
      className="relative py-24 md:py-28 bg-abyss overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gold/60 to-transparent" />

      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-sea/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-5 md:px-8 relative z-10">

        {/* Heading */}
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="text-center mb-20 md:mb-24"
        >
          <span className="text-gold font-bold tracking-[0.25em] uppercase text-xs md:text-sm block mb-3">
            Your Journey Begins Here
          </span>

          <h2 className="text-4xl md:text-6xl font-extrabold text-white font-heading tracking-wide">
            THE{' '}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-sea via-foam to-gold">
              HERO&apos;S
            </span>{' '}
            PATH
          </h2>

          <p className="text-parchment/60 mt-5 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
            Four stages. Four challenges. One journey towards becoming part of the E-Cell core team.
          </p>
        </motion.div>

        {/* Vertical timeline */}
        <div ref={listRef} className="relative">

          {/* Spine background */}
          <div
            aria-hidden="true"
            className="absolute left-[21px] md:left-1/2 top-5 bottom-5 w-[3px] -translate-x-1/2 rounded-full bg-white/10 overflow-hidden"
          >
            {/* Animated spine */}
            <motion.div
              style={{
                scaleY: reduce ? 1 : fill,
                transformOrigin: 'top',
              }}
              className="absolute inset-0 bg-linear-to-b from-sea via-tide to-gold"
            />
          </div>

          <ol className="relative space-y-12 md:space-y-16">
            {steps.map((step, index) => (
              <Stage
                key={step.numeral}
                step={step}
                index={index}
              />
            ))}
          </ol>
        </div>

      </div>
    </section>
  );
}
