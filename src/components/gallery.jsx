
import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { rise, viewportOnce } from '../animations/variants';

const IDLE = 28;
const FAST = 110;
const COPIES = 4;

// UPPER LANE: Photos 1–7
const lane1 = [
  "/eventgallery/1.jpeg",
  "/eventgallery/2.jpg",
  "/eventgallery/3.jpg",
  "/eventgallery/4.jpg",
  "/eventgallery/5.jpeg",
  "/eventgallery/6.jpg",
  "/eventgallery/7.jpg",
];

// LOWER LANE: Photos 8–14
const lane2 = [
    "/eventgallery/8.jpg",
  "/eventgallery/9.jpg",
  "/eventgallery/10.JPG",
  "/eventgallery/11.jpg",
  "/eventgallery/12.jpg",
  "/eventgallery/13.jpg",
  "/eventgallery/14.jpeg",

];

function Tile({ src, n }) {
  return (
    <div className="w-[260px] h-[170px] md:w-[360px] md:h-[225px] mr-6 rounded-xl overflow-hidden border-2 border-gold/30 hover:border-gold relative group shrink-0 transition-colors duration-300 hover:shadow-[0_0_25px_rgba(255,183,3,0.3)]">
      <img
        src={src}
        alt={`Event ${n}`}
        loading="lazy"
        draggable="false"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-linear-to-t from-deep/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
}

function Row({ name, list, trackRef, handlers, reduce }) {
  const tiles = Array.from({ length: COPIES }).flatMap(() => list);

  return (
    <div className="mb-8 last:mb-0">
      <div
        {...handlers(name)}
        className={`relative ${reduce ? 'overflow-x-auto' : 'overflow-hidden'}`}
        style={{ touchAction: 'pan-y' }}
      >
        <div ref={trackRef} className="flex w-max will-change-transform">
          {tiles.map((src, i) => (
            <Tile
              key={`${name}-${i}`}
              src={src}
              n={(i % list.length) + 1}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Gallery() {
  const reduce = useReducedMotion();

  const skyTrack = useRef(null);
  const seaTrack = useRef(null);

  const hovered = useRef(null);
  const holdTimer = useRef(null);

  useEffect(() => {
    if (reduce) return;

    const rows = {
      sky: { el: () => skyTrack.current, x: 0, v: -IDLE },
      sea: { el: () => seaTrack.current, x: 0, v: IDLE },
    };

    let raf;
    let last = performance.now();

    const step = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const h = hovered.current;

      // Hover upper: upper stops, lower moves right.
      // Hover lower: lower stops, upper moves left.
      // No hover: both move in opposite directions.
      const target = {
        sky: h === 'sky' ? 0 : - (h === 'sea' ? FAST : IDLE),
        sea: h === 'sea' ? 0 : (h === 'sky' ? FAST : IDLE),
      };

      for (const k of ['sky', 'sea']) {
        const r = rows[k];
        const el = r.el();

        if (!el) continue;

        // Smooth speed transition
        r.v += (target[k] - r.v) * Math.min(1, dt * 4);

        r.x += r.v * dt;

        // Seamless infinite loop
        const W = el.scrollWidth / COPIES;

        if (W > 0) {
          r.x %= W;
          if (r.x > 0) r.x -= W;
        }

        el.style.transform = `translate3d(${r.x}px, 0, 0)`;
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(holdTimer.current);
    };
  }, [reduce]);

  const handlers = (name) => ({
    onPointerEnter: (e) => {
      if (e.pointerType === 'mouse') {
        clearTimeout(holdTimer.current);
        hovered.current = name;
      }
    },

    onPointerLeave: (e) => {
      if (e.pointerType === 'mouse') {
        hovered.current = null;
      }
    },

    onPointerDown: (e) => {
      if (e.pointerType === 'mouse') return;

      clearTimeout(holdTimer.current);
      hovered.current = name;
    },

    onPointerUp: (e) => {
      if (e.pointerType === 'mouse') return;

      holdTimer.current = setTimeout(() => {
        hovered.current = null;
      }, 1200);
    },

    onPointerCancel: () => {
      clearTimeout(holdTimer.current);
      hovered.current = null;
    },
  });

  return (
    <section
      id="event-gallery"
      className="py-20 bg-abyss overflow-hidden relative border-t border-gold/10"
    >
      <motion.div
        variants={rise}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="container mx-auto px-6 mb-12 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-extrabold font-heading text-transparent bg-clip-text bg-linear-to-r from-sea to-gold inline-block relative">
          Event Gallery
          <div className="absolute -bottom-2 left-0 w-full h-1 bg-linear-to-r from-transparent via-gold to-transparent opacity-60"></div>
        </h2>

        <p className="text-parchment/60 mt-4">
          Glimpses of our past quests
        </p>
      </motion.div>

      <div className="relative w-full">
        <div className="absolute top-0 left-0 h-full w-16 md:w-40 bg-linear-to-r from-abyss to-transparent z-10 pointer-events-none"></div>

        <div className="absolute top-0 right-0 h-full w-16 md:w-40 bg-linear-to-l from-abyss to-transparent z-10 pointer-events-none"></div>

        <Row
          name="sky"
          list={lane1}
          trackRef={skyTrack}
          handlers={handlers}
          reduce={reduce}
        />

        <Row
          name="sea"
          list={lane2}
          trackRef={seaTrack}
          handlers={handlers}
          reduce={reduce}
        />
      </div>
    </section>
  );
}
