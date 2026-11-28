
// src/components/timeline.jsx

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import { rise, viewportOnce } from "../animations/variants";

// Update dates and descriptions whenever the recruitment schedule changes.
const steps = [
  {
    numeral: "I",
    date: "DEC 18 - 20",
    title: "Registration",
    desc: "Registration link is live. Submit your applications.",
    live: true,
  },
  {
    numeral: "II",
    date: "DEC 22 - 23",
    title: "Round 1",
    desc: "First round of technical or creative assessments.",
  },
  {
    numeral: "III",
    date: "DEC 24 - 25",
    title: "Round 2",
    desc: "Second phase of assessment for shortlisted candidates.",
  },
  {
    numeral: "IV",
    date: "DEC 28 - 29",
    title: "Interviews",
    desc: "One-on-one personal interviews with the panel.",
  },
];

function Stage({ step, index }) {
  const onLeft = index % 2 === 0;

  return (
    <li className="relative pl-16 md:pl-0 md:grid md:grid-cols-2 md:gap-16">

      {/* Timeline Number */}
      <span className="absolute left-5 md:left-1/2 top-6 -translate-x-1/2 z-10">

        {step.live && (
          <span className="absolute inset-0 rounded-full bg-sea/30 animate-ping" />
        )}

        <span
          className={`relative w-11 h-11 rounded-full flex items-center justify-center font-heading font-bold text-sm bg-abyss border-2 ${
            step.live
              ? "border-gold text-gold shadow-[0_0_20px_rgba(255,183,3,0.25)]"
              : "border-sea text-foam"
          }`}
        >
          {step.numeral}
        </span>
      </span>

      {/* Timeline Card */}
      <motion.div
        initial={{ opacity: 0, x: onLeft ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={viewportOnce}
        transition={{
          duration: 0.6,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`relative ${
          onLeft ? "md:col-start-1" : "md:col-start-2"
        }`}
      >

        {/* Connecting Line */}
        <span
          aria-hidden="true"
          className={`hidden md:block absolute top-[2.15rem] h-px w-8 bg-sea/60 ${
            onLeft ? "-right-8" : "-left-8"
          }`}
        />

        <div
          className={`relative rounded-2xl border bg-deep/60 backdrop-blur-sm p-6 transition-all duration-300 ${
            step.live
              ? "border-gold/60 shadow-[0_0_28px_rgba(255,183,3,0.10)]"
              : "border-sea/30 hover:border-gold/50 hover:shadow-[0_0_25px_rgba(0,180,216,0.10)]"
          }`}
        >

          {/* Date and Status */}
          <div className="flex items-center gap-3 mb-3">
            <p className="text-gold font-bold tracking-[0.2em] text-xs uppercase">
              {step.date}
            </p>

            {step.live && (
              <span className="text-[9px] font-bold tracking-widest text-abyss bg-gold px-2 py-1 rounded">
                LIVE NOW
              </span>
            )}
          </div>

          {/* Stage Title */}
          <h3 className="font-heading text-xl md:text-2xl font-bold text-parchment mb-2">
            {step.title}
          </h3>

          {/* Description */}
          <p className="text-sm text-foam/80 leading-relaxed">
            {step.desc}
          </p>

          {/* Active Stage Highlight */}
          {step.live && (
            <span className="absolute bottom-0 left-6 right-6 h-0.5 rounded-full bg-linear-to-r from-sea via-gold to-camp" />
          )}

        </div>
      </motion.div>
    </li>
  );
}

export default function RecruitmentTimeline() {
  const listRef = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start 70%", "end 60%"],
  });

  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="roadmap"
      className="relative py-24 bg-abyss overflow-hidden"
    >

      {/* Top Border */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-gold/60 to-transparent" />

      {/* Background Glow */}
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 bg-sea/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">

        {/* Heading */}
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-extrabold text-parchment mb-4 font-heading tracking-wide">
            THE{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-gold via-camp to-gold">
              HERO&apos;S
            </span>{" "}
            PATH
          </h2>

          <p className="text-foam/70 max-w-md mx-auto">
            Four trials stand between you and the E-Cell core team.
          </p>
        </motion.div>

        {/* Timeline */}
        <div ref={listRef} className="relative">

          {/* Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-0 bottom-0 w-[3px] -translate-x-1/2 rounded-full bg-foam/20 overflow-hidden"
          >
            <motion.div
              style={{
                scaleY: reduce ? 1 : fill,
                transformOrigin: "top",
              }}
              className="absolute inset-0 bg-linear-to-b from-sea via-foam to-gold"
            />
          </div>

          <ol className="relative space-y-12 md:space-y-16">
            {steps.map((step, index) => (
              <Stage
                key={step.title}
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
