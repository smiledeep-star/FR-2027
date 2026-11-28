// src/components/GreekKey.jsx
// Thin meander (Greek key) divider between sections.
import React from 'react';

const tile = encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 14 14'><path d='M0 13H1V1H13V10H5V5H9' fill='none' stroke='rgb(255,183,3)' stroke-width='1.5' stroke-linecap='square'/></svg>"
);

export default function GreekKey({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`h-3.5 w-full opacity-30 ${className}`}
      style={{
        backgroundImage: `url("data:image/svg+xml,${tile}")`,
        backgroundRepeat: 'repeat-x',
        backgroundPosition: 'center',
        maskImage: 'linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)',
        WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 15%, #000 85%, transparent)',
      }}
    />
  );
}
