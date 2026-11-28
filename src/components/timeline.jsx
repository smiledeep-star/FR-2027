// src/components/timeline.jsx
// STAIRWAY TO OLYMPUS: vertical timeline driven by real dates.
//  - Bronze "tablet" cards (same family as the registration tablet + Greek key dividers)
//  - Nodes have no numbers: upcoming = hollow coin, done = gold coin, live = trident + ripples
//  - The river of light on the spine only flows as far as today's date says it should
//
// Preview any day without waiting:  http://localhost:5173/?tl=2026-12-10
import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { stagger, rise, viewportOnce } from '../animations/variants';
import Trident from './Trident';

/* ------------------------------------------------------------------ */
/*  SCHEDULE: edit dates here only. (month, day) are inclusive.        */
/* ------------------------------------------------------------------ */
const YEAR = 2026;
const range = (m1, d1, m2, d2) => ({
  start: new Date(YEAR, m1 - 1, d1), // 00:00 on the first day
  until: new Date(YEAR, m2 - 1, d2 + 1), // 00:00 after the last day
});

const steps = [
  {
    date: 'Nov 29 – Dec 20',
    ...range(11, 29, 12, 20),
    title: 'Registration',
    desc: 'Registration link is live. Submit your applications.',
    closes: 'Closes',
  },
  {
    date: 'Dec 22 – 23',
    ...range(12, 22, 12, 23),
    title: 'Task Round 1',
    desc: 'First round of technical or creative assessments.',
  },
  {
    date: 'Dec 26 – 27',
    ...range(12, 26, 12, 27),
    title: 'Task Round 2',
    desc: 'Second phase of assessment for shortlisted candidates.',
  },
  {
    date: 'Dec 30 – 31',
    ...range(12, 30, 12, 31),
    title: 'Interviews',
    desc: 'One-on-one personal interviews with the panel.',
  },
];

/* ------------------------------------------------------------------ */
/*  Date helpers                                                       */
/* ------------------------------------------------------------------ */
const DAY = 86400000;

function getNow() {
  if (typeof window !== 'undefined') {
    const p = new URLSearchParams(window.location.search).get('tl');
    const m = p && p.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (m) return new Date(+m[1], +m[2] - 1, +m[3], 12);
  }
  return new Date();
}

const statusOf = (step, now) =>
  now < step.start ? 'upcoming' : now >= step.until ? 'done' : 'live';

const daysUntil = (date, now) => Math.max(1, Math.ceil((date - now) / DAY));

function metaFor(step, status, now) {
  if (status === 'done') return 'Completed';
  if (status === 'live') return 'Live now';
  return null; // upcoming stages show no pill
}

/**
 * How far (px) the glow should reach below the first node.
 * Each node sits at its stage's START date; the glow travels from one node
 * to the next in proportion to the days that have passed between them.
 */
function progressPx(centers, now) {
  const last = steps.length - 1;
  if (centers.length < steps.length) return 0;
  const t = now.getTime();
  if (t < steps[0].start.getTime()) return 0;
  if (t >= steps[last].until.getTime()) return centers[last] - centers[0];
  for (let i = 0; i < last; i++) {
    const a = steps[i].start.getTime();
    const b = steps[i + 1].start.getTime();
    if (t >= a && t < b) {
      const base = centers[i] - centers[0];
      const gap = centers[i + 1] - centers[i];
      const byDate = ((t - a) / (b - a)) * gap;
      // while a stage is live, the glow always leaves its node by a visible stretch
      const min = t < steps[i].until.getTime() ? Math.min(gap * 0.2, 60) : 0;
      return base + Math.max(byDate, min);
    }
  }
  return centers[last] - centers[0]; // inside the final stage
}

/* ------------------------------------------------------------------ */
/*  Bronze tablet look                                                 */
/* ------------------------------------------------------------------ */
const cut = (c) =>
  `polygon(${c}px 0, calc(100% - ${c}px) 0, 100% ${c}px, 100% calc(100% - ${c}px), calc(100% - ${c}px) 100%, ${c}px 100%, 0 calc(100% - ${c}px), 0 ${c}px)`;

const keyTile = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14'><path d='M0 13H1V1H13V10H5V5H9' fill='none' stroke='rgb(255,183,3)' stroke-width='1.5' stroke-linecap='square'/></svg>"
);

const frameClass = {
  live: 'bg-linear-to-br from-sea via-gold/80 to-gold',
  done: 'bg-gold/45',
  upcoming: 'bg-gold/20',
};

const glowFilter = {
  live: 'drop-shadow(0 0 16px rgba(0,180,216,0.30))',
  done: 'drop-shadow(0 0 8px rgba(255,183,3,0.10))',
  upcoming: 'none',
};

const pillClass = {
  live: 'text-sea bg-sea/10 border-sea/40',
  done: 'text-gold/90 bg-gold/5 border-gold/30',
  upcoming: 'text-foam/70 bg-white/5 border-white/10',
};

/* ------------------------------------------------------------------ */
/*  Node (the circle on the spine). No numbers.                        */
/* ------------------------------------------------------------------ */
function Node({ status, nodeRef, reduce }) {
  const live = status === 'live';
  const done = status === 'done';

  return (
    <span
      ref={nodeRef}
      className="absolute left-[22px] md:left-1/2 top-6 -translate-x-1/2 z-20 w-11 h-11"
    >
      {live && (
        <>
          {/* water ripples, expanding outward */}
          {!reduce &&
            [0, 1, 2].map((i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-sea"
                initial={{ scale: 1, opacity: 0.7 }}
                animate={{ scale: 2.4, opacity: 0 }}
                transition={{ duration: 2.8, repeat: Infinity, delay: i * 0.93, ease: 'easeOut' }}
              />
            ))}
          {/* slow-turning bronze ring */}
          <span
            aria-hidden="true"
            className="absolute -inset-1.5 rounded-full border border-dashed border-gold/70 animate-spin-slow"
          />
          <span aria-hidden="true" className="absolute -inset-1 rounded-full bg-sea/25 blur-md" />
        </>
      )}

      <span
        className={`relative w-11 h-11 rounded-full border-2 flex items-center justify-center bg-abyss ${
          live
            ? 'border-gold bg-linear-to-b from-deep to-abyss animate-tide-glow'
            : done
            ? 'border-gold bg-gold/15'
            : 'border-gold/30'
        }`}
      >
        {live && <Trident glow={false} className="h-7 w-auto" />}
        {done && <Check className="w-5 h-5 text-gold" strokeWidth={3} />}
        {!live && !done && <span className="w-3 h-3 rounded-full border border-gold/40" />}
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Stage                                                              */
/* ------------------------------------------------------------------ */
function Stage({ step, index, status, now, nodeRef, reduce }) {
  const onLeft = index % 2 === 0;
  const live = status === 'live';
  const done = status === 'done';
  const left = daysUntil(step.until, now); // days remaining incl. today (live only)

  return (
    <motion.li
      variants={rise}
      className="relative grid grid-cols-[44px_minmax(0,1fr)] md:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)] gap-x-5 md:gap-x-0"
    >
      <Node status={status} nodeRef={nodeRef} reduce={reduce} />

      <div
        className={`col-start-2 min-w-0 relative ${
          onLeft ? 'md:col-start-1 md:mr-8' : 'md:col-start-3 md:ml-8'
        }`}
        style={{ filter: glowFilter[status] }}
      >
        {/* Stem joining the tablet to its node */}
        <span
          aria-hidden="true"
          className={`absolute top-[46px] h-px ${
            onLeft
              ? 'left-[-20px] w-5 md:left-auto md:right-[-38px] md:w-[38px]'
              : 'left-[-20px] w-5 md:left-[-38px] md:w-[38px]'
          } ${live ? 'bg-gold' : done ? 'bg-gold/60' : 'bg-gold/25'}`}
        />

        {/* Tablet: chamfered bronze frame around an oracle-screen face */}
        <div style={{ clipPath: cut(12) }} className={`p-px ${frameClass[status]}`}>
          <div
            style={{ clipPath: cut(9) }}
            className={`relative bg-[#050d2b] px-6 pt-8 pb-6 text-left ${
              live ? '' : 'opacity-90'
            }`}
          >
            {/* screen tint, same as the registration tablet */}
            <div
              aria-hidden="true"
              className={`absolute inset-0 pointer-events-none bg-linear-to-b ${
                live ? 'from-sea/15' : 'from-sea/5'
              } to-transparent`}
            />

            {/* Greek key band along the top */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-2.5 opacity-25"
              style={{
                backgroundImage: `url("data:image/svg+xml,${keyTile}")`,
                backgroundSize: '10px 10px',
                backgroundRepeat: 'repeat-x',
                maskImage: 'linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(90deg, transparent, #000 25%, #000 75%, transparent)',
              }}
            />

            <div className="relative flex flex-wrap items-center justify-between gap-x-3 gap-y-2 mb-3">
              <p className={`font-heading font-bold text-sm tracking-wide ${live || done ? 'text-gold' : 'text-gold/70'}`}>
                {step.date}
              </p>

              {metaFor(step, status, now) && (
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${pillClass[status]}`}
                >
                  {live && <span className="w-1.5 h-1.5 rounded-full bg-sea animate-pulse" />}
                  {done && <Check className="w-3 h-3" strokeWidth={3} />}
                  {metaFor(step, status, now)}
                </span>
              )}
            </div>

            <h3 className="relative font-heading text-xl md:text-2xl font-bold text-white mb-2">
              {step.title}
            </h3>

            <p className="relative text-sm text-parchment/70 leading-relaxed">{step.desc}</p>

            {live && (
              <p className="relative mt-4 text-xs font-bold text-gold">
                {left === 1 ? 'Last day: closes tonight' : `${left} days left`}
              </p>
            )}

            {/* Live tablets get a light that sweeps along the bottom edge */}
            {live && !reduce && (
              <span aria-hidden="true" className="absolute bottom-0 left-0 right-0 h-0.5 overflow-hidden">
                <motion.span
                  className="block h-full w-1/3 bg-linear-to-r from-transparent via-sea to-gold"
                  initial={{ x: '-100%' }}
                  animate={{ x: '300%' }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                />
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.li>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */
export default function RecruitmentTimeline() {
  const reduce = useReducedMotion();
  const listRef = useRef(null);
  const nodeRefs = useRef([]);
  const inView = useInView(listRef, { once: true, amount: 0.2 });

  const [now, setNow] = useState(getNow);
  const [centers, setCenters] = useState([]);

  // keep statuses fresh if the tab stays open across midnight
  useEffect(() => {
    const id = setInterval(() => setNow(getNow()), 5 * 60 * 1000);
    return () => clearInterval(id);
  }, []);

  // Measure node centres with offsetTop: unlike getBoundingClientRect it ignores
  // the rise animation's transform, so the spine is exact from the first frame.
  useEffect(() => {
    const measure = () => {
      const c = nodeRefs.current.map((n) =>
        n && n.offsetParent ? n.offsetParent.offsetTop + n.offsetTop + n.offsetHeight / 2 : null
      );
      if (c.length < steps.length || c.some((v) => v == null)) return;
      setCenters((prev) => (prev.length === c.length && prev.every((v, i) => v === c[i]) ? prev : c));
    };

    measure();
    const ro = new ResizeObserver(measure);
    if (listRef.current) ro.observe(listRef.current);
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  const ready = centers.length === steps.length;
  const top = ready ? centers[0] : 0;
  const total = ready ? centers[centers.length - 1] - centers[0] : 0;
  const progress = ready ? Math.min(total, Math.max(0, progressPx(centers, now))) : 0;
  const showHead = progress > 0 && progress < total - 1;

  return (
    <section id="roadmap" className="relative py-24 bg-abyss overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gold/60 to-transparent" />
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-tide/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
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

        <motion.ol
          ref={listRef}
          variants={stagger(0.15)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="relative grid gap-12 md:gap-16"
        >
          {/* Spine track (always there) */}
          {ready && (
            <span
              aria-hidden="true"
              className="absolute left-[22px] md:left-1/2 -translate-x-1/2 w-px bg-gold/25"
              style={{ top, height: total }}
            />
          )}

          {/* River of light: reaches only as far as today's date */}
          {ready && progress > 0 && (
            <motion.div
              aria-hidden="true"
              className="absolute left-[22px] md:left-1/2 -translate-x-1/2 w-[3px]"
              style={{ top, height: 0 }}
              animate={{ height: inView ? progress : 0 }}
              transition={{ duration: reduce ? 0 : 1.6, ease: 'easeInOut' }}
            >
              <div
                className="absolute inset-0 overflow-hidden rounded-full bg-linear-to-b from-sea via-sea to-gold"
                style={{ boxShadow: '0 0 12px rgba(0,180,216,0.6)' }}
              >
                {/* beads of light running down the current */}
                {!reduce &&
                  [0, 1].map((i) => (
                    <motion.span
                      key={i}
                      className="absolute left-0 right-0 h-16 bg-linear-to-b from-transparent via-white/80 to-transparent"
                      initial={{ y: -64 }}
                      animate={{ y: progress }}
                      transition={{
                        duration: Math.max(2.4, progress / 110),
                        repeat: Infinity,
                        ease: 'linear',
                        delay: 1.6 + i * 1.5,
                      }}
                    />
                  ))}
              </div>

              {/* leading drop */}
              {showHead && (
                <span className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 w-3 h-3">
                  <span className="absolute inset-0 rounded-full bg-gold shadow-[0_0_14px_3px_rgba(255,183,3,0.7)]" />
                  {!reduce && (
                    <motion.span
                      className="absolute inset-0 rounded-full border border-gold"
                      animate={{ scale: [1, 2.6], opacity: [0.8, 0] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeOut' }}
                    />
                  )}
                </span>
              )}
            </motion.div>
          )}

          {steps.map((step, index) => (
            <Stage
              key={step.title}
              step={step}
              index={index}
              status={statusOf(step, now)}
              now={now}
              reduce={reduce}
              nodeRef={(el) => {
                nodeRefs.current[index] = el;
              }}
            />
          ))}
        </motion.ol>
      </div>
    </section>
  );
}


 
