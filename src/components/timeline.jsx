

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { stagger, rise, viewportOnce } from '../animations/variants';

const steps = [
  {
    date: 'NOV 30 - DEC 20',
    title: 'Registration',
    desc: 'Registration link is live. Submit your applications.',
    live: true,
  },
  {
    date: 'DEC 22 - 23',
    title: 'Task Round 1',
    desc: 'First round of technical or creative assessments.',
  },
  {
    date: 'DEC 26 - 27',
    title: 'Task Round 2',
    desc: 'Second phase of assessment for shortlisted candidates.',
  },
  {
    date: 'DEC 30 - 31',
    title: 'Interviews',
    desc: 'One-on-one personal interviews with the panel.',
  },
];

function Stage({ step, index, nodeRef }) {
  const onLeft = index % 2 === 0;

  return (
    <motion.li
      variants={rise}
      className="relative grid grid-cols-[44px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] gap-x-5 md:gap-x-0"
    >
      {/* Numbered node */}
      <span
        ref={nodeRef}
        className="absolute left-[21px] md:left-1/2 top-6 -translate-x-1/2 z-20"
      >
        {step.live && (
          <span className="absolute -inset-1 rounded-full bg-sea/30 blur-md animate-pulse" />
        )}

        <span
          className={`relative w-11 h-11 rounded-full border-2 flex items-center justify-center font-heading font-bold bg-abyss ${
            step.live
              ? 'border-gold text-gold shadow-[0_0_20px_rgba(255,183,3,0.55)]'
              : 'border-gold/40 text-parchment/70'
          }`}
        >
          {index + 1}
        </span>
      </span>

      {/* Timeline card */}
      <div
        className={`col-start-2 min-w-0 ${
          onLeft
            ? 'md:col-start-1 md:mr-8'
            : 'md:col-start-3 md:ml-8'
        }`}
      >
        {/* Gradient border uses the same colours as the heading */}
        <motion.div
          initial={{ opacity: 0, x: onLeft ? -35 : 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={viewportOnce}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className={`rounded-2xl p-[1px] bg-gradient-to-r from-sea/70 to-gold/70 ${
            step.live
              ? 'shadow-[0_0_24px_rgba(0,180,216,0.20)]'
              : 'shadow-[0_0_12px_rgba(0,180,216,0.08)]'
          }`}
        >
          {/* Same card background used in WhyFR */}
          <div className="relative h-full rounded-2xl bg-deep/40 backdrop-blur-sm border border-white/10 p-6 text-left">

            <div className="flex flex-wrap items-center gap-3 mb-2">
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
              <span className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full bg-gradient-to-r from-sea to-gold" />
            )}
          </div>
        </motion.div>
      </div>
    </motion.li>
  );
}

export default function RecruitmentTimeline() {
  const listRef = useRef(null);
  const nodeRefs = useRef([]);
  const [spine, setSpine] = useState({
    top: 46,
    height: 0,
    glow: 0,
  });

  // Measure the nodes so the permanent spine and live glow
  // end exactly at the correct stage, on desktop and mobile.
  useEffect(() => {
    const updateSpine = () => {
      const list = listRef.current;
      const firstNode = nodeRefs.current[0];
      const lastNode = nodeRefs.current[steps.length - 1];
      const liveIndex = steps.findIndex((step) => step.live);
      const liveNode = liveIndex >= 0 ? nodeRefs.current[liveIndex] : null;

      if (!list || !firstNode || !lastNode) return;

      const listRect = list.getBoundingClientRect();
      const firstRect = firstNode.getBoundingClientRect();
      const lastRect = lastNode.getBoundingClientRect();

      const firstCenter =
        firstRect.top + firstRect.height / 2 - listRect.top;

      const lastCenter =
        lastRect.top + lastRect.height / 2 - listRect.top;

      const liveCenter = liveNode
        ? liveNode.getBoundingClientRect().top +
          liveNode.getBoundingClientRect().height / 2 -
          listRect.top
        : firstCenter;

      setSpine({
        top: firstCenter,
        height: lastCenter - firstCenter,
        glow: liveIndex >= 0 ? liveCenter - firstCenter : 0,
      });
    };

    updateSpine();

    const observer = new ResizeObserver(updateSpine);

    if (listRef.current) observer.observe(listRef.current);

    nodeRefs.current.forEach((node) => {
      if (node) observer.observe(node);
    });

    window.addEventListener('resize', updateSpine);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updateSpine);
    };
  }, []);

  return (
    <section
      id="roadmap"
      className="relative py-24 bg-abyss overflow-hidden"
    >
      {/* Original section decorations */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gold/60 to-transparent" />

      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-tide/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">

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
            <span className="text-transparent bg-clip-text bg-linear-to-r from-sea to-gold">
              HERO'S
            </span>{' '}
            PATH
          </h2>

          <p className="text-parchment/60 max-w-2xl mx-auto">
            Your path to ascending Olympus and becoming part of the E-Cell Core Team.
          </p>
        </motion.div>

        {/* Vertical timeline */}
        <motion.ol
          ref={listRef}
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative grid gap-12 md:gap-16"
        >
          {/* Permanent vertical spine */}
          <span
            aria-hidden="true"
            className="absolute left-[21px] md:left-1/2 -translate-x-1/2 w-px bg-gold/30"
            style={{
              top: `${spine.top}px`,
              height: `${spine.height}px`,
            }}
          />

          {/* Glow only reaches the currently live stage */}
          {spine.glow > 0 && (
            <motion.span
              aria-hidden="true"
              className="absolute left-[21px] md:left-1/2 -translate-x-1/2 w-[3px] origin-top bg-gradient-to-b from-sea via-sea to-gold shadow-[0_0_12px_rgba(0,180,216,0.65)]"
              style={{
                top: `${spine.top}px`,
                height: `${spine.glow}px`,
              }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            >
              <motion.span
                className="absolute -top-2 left-1/2 -translate-x-1/2 w-2 h-8 rounded-full bg-sea blur-[5px]"
                animate={{ y: [0, Math.max(spine.glow - 20, 0), 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
            </motion.span>
          )}

          {steps.map((step, index) => (
            <Stage
              key={step.title}
              step={step}
              index={index}
              nodeRef={(element) => {
                nodeRefs.current[index] = element;
              }}
            />
          ))}
        </motion.ol>
      </div>
    </section>
  );
}


 
