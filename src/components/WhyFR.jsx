// src/components/WhyFR.jsx
// An armillary sphere: the six reasons orbit like stars. Moving the mouse across it spins it;
// whichever card is nearest the front is "active" and its full text shows in the side panel.
// Touch: drag to spin or tap a card. Reduced motion: plain grid.
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion, useInView } from 'framer-motion';
import { Users, CalendarCheck, Gift, FileText, Star, Sparkles } from 'lucide-react';
import { stagger, rise, ripple, viewportOnce } from '../animations/variants';

// TODO: last item mentions E-Summit'26: update the year if needed
const features = [
  { title: "Networking", desc: "Build meaningful connections with like-minded students and interact with accomplished alumni entrepreneurs attending the event.", icon: Users, color: "from-tide to-sea", shadow: "shadow-sea/30" },
  { title: "Event Management", desc: "Acquire refined event management skills as a part of Team E-Cell through active involvement in major events.", icon: CalendarCheck, color: "from-deep to-tide", shadow: "shadow-tide/30" },
  { title: "Exclusive Perks", desc: "Engage directly with investors and startups while accessing limited merchandise available only to the core team.", icon: Gift, color: "from-gold to-camp", shadow: "shadow-gold/30" },
  { title: "Resume Enhancement", desc: "Strengthen your profile by adding your experience as an FR and representing the organising team of E-Summit.", icon: FileText, color: "from-foam to-sea", shadow: "shadow-foam/30" },
  { title: "Creators and Celebrities", desc: "Interact with notable creators and prominent guests who will be present at the event.", icon: Star, color: "from-camp to-riptide", shadow: "shadow-camp/30" },
  { title: "Invaluable experience", desc: "Gain invaluable experience hosting Central India's largest entrepreneurial fest, E-Summit'27", icon: Sparkles, color: "from-gold to-sea", shadow: "shadow-gold/30" },
];

const N = features.length;
// longitude (theta) spread around the sphere, latitude (phi) zig-zagging so neighbours don't collide
const POINTS = features.map((_, i) => ({ theta: (i / N) * Math.PI * 2, phi: i % 2 === 0 ? 0.36 : -0.36 }));
const IDLE_SPIN = 0.2; // rad/s

const wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));

function Heading() {
  return (
    <motion.div variants={stagger(0.15)} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-center mb-14">
      <motion.span variants={rise} className="inline-block py-1 px-3 rounded-full bg-white/5 border border-gold/30 text-gold text-sm font-bold tracking-widest mb-4 uppercase">
        Unlock Your Potential
      </motion.span>
      <motion.h2 variants={rise} className="text-4xl md:text-6xl font-extrabold text-white mb-6 font-heading tracking-tight">
        Why Choose <span className="text-transparent bg-clip-text bg-linear-to-r from-sea to-gold">FR?</span>
      </motion.h2>
      <motion.p variants={rise} className="text-parchment/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
        Enter a world of opportunity with the FR Recruitment, where every idea is a task, aimed at driving bold ambitions and unlocking your true potential.
      </motion.p>
    </motion.div>
  );
}

function IconBox({ item, size = 'w-12 h-12', iconSize = 'w-6 h-6' }) {
  return (
    <div className={`${size} rounded-xl bg-linear-to-br ${item.color} flex items-center justify-center shadow-lg ${item.shadow}`}>
      <item.icon className={`text-white ${iconSize}`} strokeWidth={2.5} />
    </div>
  );
}

/* ---------- Reduced-motion fallback: the plain grid ---------- */
function Grid() {
  return (
    <motion.div variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {features.map((item) => (
        <motion.div key={item.title} variants={ripple} className="relative h-full bg-deep/40 border border-white/10 rounded-2xl p-8">
          <div className="mb-6"><IconBox item={item} size="w-14 h-14" iconSize="w-7 h-7" /></div>
          <h3 className="text-2xl font-bold text-white mb-3 font-heading">{item.title}</h3>
          <p className="text-parchment/70 text-base leading-relaxed">{item.desc}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}

/* ---------- The sphere ---------- */
function Sphere() {
  const boxRef = useRef(null);
  const nodeRefs = useRef([]);
  const inView = useInView(boxRef, { amount: 0.2 });
  const inViewRef = useRef(false);
  const [active, setActive] = useState(0);
  const activeRef = useRef(0);
  const size = useRef(460);
  const rot = useRef({ yaw: 0, pitch: 0, vel: IDLE_SPIN });
  const mouse = useRef({ x: 0, y: 0, inside: false });
  const snap = useRef(null);
  const holdUntil = useRef(0);
  const drag = useRef({ on: false, lastX: 0 });
  // after a click-to-front, stay put until the pointer actually moves again
  const anchored = useRef(false);
  const anchor = useRef({ x: 0, y: 0 });
  const lastPos = useRef({ x: 0, y: 0 });

  useEffect(() => { inViewRef.current = inView; }, [inView]);

  // measure
  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => { size.current = el.clientWidth; });
    ro.observe(el);
    size.current = el.clientWidth;
    return () => ro.disconnect();
  }, []);

  // animation loop (mutates DOM directly; React only re-renders when the active card changes)
  useEffect(() => {
    let raf;
    let last = performance.now();
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!inViewRef.current) return;

      const r = rot.current;
      if (snap.current) {
        const dy = wrapAngle(snap.current.yaw - r.yaw);
        const dp = snap.current.pitch - r.pitch;
        r.yaw += dy * Math.min(1, dt * 5);
        r.pitch += dp * Math.min(1, dt * 5);
        r.vel = 0;
        if (Math.abs(dy) < 0.01 && Math.abs(dp) < 0.01) {
          snap.current = null;
          holdUntil.current = now + 3000;
          anchored.current = mouse.current.inside;
          anchor.current = { ...lastPos.current };
        }
      } else {
        let tv = IDLE_SPIN;
        let tp = 0;
        if (now < holdUntil.current || (anchored.current && mouse.current.inside)) { tv = 0; tp = r.pitch; }
        else if (mouse.current.inside) {
          const d = mouse.current.x; // -1..1
          tv = Math.abs(d) < 0.15 ? 0 : (d - Math.sign(d) * 0.15) * 3.2; // dead-zone in the middle
          tp = -mouse.current.y * 0.35;
        }
        r.vel += (tv - r.vel) * Math.min(1, dt * 3);
        r.yaw += r.vel * dt;
        r.pitch += (tp - r.pitch) * Math.min(1, dt * 2);
      }

      const R = size.current * 0.34;
      const base = size.current < 400 ? 0.78 : 1;
      const cp = Math.cos(r.pitch);
      const sp = Math.sin(r.pitch);
      let best = 0;
      let bestZ = -2;
      const zs = [];
      for (let i = 0; i < N; i++) {
        const { theta, phi } = POINTS[i];
        const a = theta + r.yaw;
        const x = Math.cos(phi) * Math.sin(a);
        const y = Math.sin(phi);
        const z = Math.cos(phi) * Math.cos(a);
        const y2 = y * cp - z * sp;
        const z2 = y * sp + z * cp;
        zs[i] = z2;
        if (z2 > bestZ) { bestZ = z2; best = i; }
        const t = (z2 + 1) / 2;
        const el = nodeRefs.current[i];
        if (!el) continue;
        el.style.transform = `translate3d(${x * R}px, ${-y2 * R * 0.95}px, 0) translate(-50%, -50%) scale(${(0.55 + 0.45 * t) * base})`;
        el.style.opacity = String(0.22 + 0.78 * t);
        el.style.zIndex = String(Math.round(t * 100));
        el.style.filter = `blur(${((1 - t) * 1.6).toFixed(2)}px)`;
        el.style.pointerEvents = z2 < -0.15 ? 'none' : 'auto';
      }
      // hysteresis so the panel doesn't flicker between two similar cards
      if (best !== activeRef.current && bestZ > zs[activeRef.current] + 0.06) {
        activeRef.current = best;
        setActive(best);
      }
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, []);

  const goTo = useCallback((i) => {
    snap.current = { yaw: -POINTS[i].theta, pitch: POINTS[i].phi };
  }, []);

  const onPointerMove = (e) => {
    const rect = boxRef.current.getBoundingClientRect();
    if (e.pointerType === 'mouse') {
      mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.current.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      mouse.current.inside = true;
      lastPos.current = { x: e.clientX, y: e.clientY };
      if (anchored.current && Math.hypot(e.clientX - anchor.current.x, e.clientY - anchor.current.y) > 10) anchored.current = false;
    } else if (drag.current.on) {
      snap.current = null;
      rot.current.yaw += (e.clientX - drag.current.lastX) * 0.012;
      drag.current.lastX = e.clientX;
      holdUntil.current = performance.now() + 1500;
    }
  };
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') drag.current = { on: true, lastX: e.clientX };
  };
  const endDrag = () => { drag.current.on = false; };
  const onPointerLeave = (e) => { if (e.pointerType === 'mouse') { mouse.current.inside = false; anchored.current = false; } endDrag(); };

  const item = features[active];

  return (
    <div className="grid lg:grid-cols-2 gap-10 lg:gap-6 items-center">
      {/* sphere */}
      <div
        ref={boxRef}
        onPointerMove={onPointerMove}
        onPointerDown={onPointerDown}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onPointerLeave={onPointerLeave}
        className="relative w-full max-w-[480px] aspect-square mx-auto select-none"
        style={{ touchAction: 'pan-y' }}
      >
        {/* armillary rings */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none" fill="none" aria-hidden="true">
          <circle cx="50" cy="50" r="40" stroke="rgba(255,183,3,0.25)" strokeWidth="0.35" />
          <ellipse cx="50" cy="50" rx="40" ry="11" stroke="rgba(255,183,3,0.35)" strokeWidth="0.35" />
          <ellipse cx="50" cy="50" rx="40" ry="11" stroke="rgba(0,180,216,0.3)" strokeWidth="0.35" transform="rotate(60 50 50)" />
          <ellipse cx="50" cy="50" rx="40" ry="11" stroke="rgba(0,180,216,0.3)" strokeWidth="0.35" transform="rotate(120 50 50)" />
        </svg>
        <div className="absolute inset-[28%] rounded-full bg-sea/15 blur-3xl pointer-events-none"></div>

        {/* nodes */}
        {features.map((f, i) => (
          <div key={f.title} ref={(el) => { nodeRefs.current[i] = el; }} className="absolute top-1/2 left-1/2 will-change-transform" style={{ width: 92 }}>
            <button
              type="button"
              onClick={() => goTo(i)}
              onFocus={() => goTo(i)}
              aria-label={`${f.title}: bring to front`}
              className={`w-full flex flex-col items-center gap-2 p-2 rounded-2xl border transition-colors duration-300 ${
                i === active ? 'bg-deep/80 border-gold/70 shadow-[0_0_24px_rgba(255,183,3,0.35)]' : 'bg-deep/50 border-white/10'
              }`}
            >
              <IconBox item={f} size="w-11 h-11" iconSize="w-5 h-5" />
              <span className="text-[10px] leading-tight font-bold text-white text-center">{f.title}</span>
            </button>
          </div>
        ))}
      </div>

      {/* detail panel */}
      <div className="text-center lg:text-left">
        <div className="min-h-[210px] flex items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, transition: { duration: 0.12 } }}
              transition={{ duration: 0.35 }}
              className="w-full"
            >
              <div className="flex justify-center lg:justify-start mb-5"><IconBox item={item} size="w-14 h-14" iconSize="w-7 h-7" /></div>
              <h3 className="text-3xl font-bold text-white mb-3 font-heading">{item.title}</h3>
              <p className="text-parchment/75 text-lg leading-relaxed">{item.desc}</p>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}

export default function WhyFR() {
  const reduce = useReducedMotion();
  return (
    <section id="why-fr" className="relative py-24 px-4 overflow-hidden bg-abyss">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-tide/20 rounded-full blur-[120px] pointer-events-none z-0"></div>
      <div className="container mx-auto relative z-10 max-w-6xl">
        <Heading />
        {reduce ? <Grid /> : <Sphere />}
      </div>
    </section>
  );
}
