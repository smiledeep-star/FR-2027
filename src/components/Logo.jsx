// src/components/Logo.jsx
// Header logo: E-SUMMIT with the "E" in this year's orange (the same gold-to-orange as "PROGRAMME").
//
// NOTE: this is a typographic stand-in. To use the real E-Summit logo file instead:
//   1. put it at public/esummit-logo.svg
//   2. set USE_IMAGE_LOGO = true below
//   (to recolour the "e" inside the real SVG, open the .svg in a text editor and change that path's fill to #FF6B1A)
import React from 'react';

const USE_IMAGE_LOGO = false;

export default function Logo({ className = '' }) {
  if (USE_IMAGE_LOGO) {
    return <img src="/esummit-logo.svg" alt="E-Summit" className={`h-14 w-auto ${className}`} />;
  }
  return (
    <span className={`inline-flex items-baseline leading-none select-none ${className}`} role="img" aria-label="E-Summit">
      <span className="font-heading font-black text-4xl md:text-5xl text-gold-shine animate-gradient-xy">E</span>
      <span className="font-heading font-extrabold text-xl md:text-2xl tracking-[0.2em] text-white">-SUMMIT</span>
    </span>
  );
}
