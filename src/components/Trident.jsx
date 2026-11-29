// src/components/Trident.jsx
// Inline SVG trident (Greek style: curved side prongs). Used in hero, cursor and preloader.
import React, { useId } from 'react';

export default function Trident({ className = '', glow = true }) {
  const id = `trident-${useId().replace(/:/g, '')}`;
  return (
    <svg viewBox="0 0 64 140" className={className} fill="none" aria-hidden="true">
      <defs>
        {/* userSpaceOnUse: a plain objectBoundingBox gradient fails on perfectly vertical/horizontal lines */}
        <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="140">
          <stop offset="0" stopColor="#FFD166" />
          <stop offset="0.55" stopColor="#FFB703" />
          <stop offset="1" stopColor="#FF6B1A" />
        </linearGradient>
      </defs>
      <g
        stroke={`url(#${id})`}
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={glow ? { filter: 'drop-shadow(0 0 10px rgba(255,183,3,0.45))' } : undefined}
      >
        <line x1="32" y1="26" x2="32" y2="134" />
        <line x1="24" y1="104" x2="40" y2="104" />
        <path d="M12 12 V36 Q12 54 32 54 Q52 54 52 36 V12" />
      </g>
      <g fill={`url(#${id})`}>
        <path d="M32 2 L39 20 H25 Z" />
        <path d="M12 4 L18 20 H6 Z" />
        <path d="M52 4 L58 20 H46 Z" />
      </g>
    </svg>
  );
}
