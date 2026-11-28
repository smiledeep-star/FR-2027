// src/components/Riptide.jsx
// A pen that extends into a sword when the parent (.group) is hovered.
import React from 'react';

export default function Riptide({ className = '' }) {
  const t = 'transition-transform duration-300 ease-out';
  const box = { transformBox: 'fill-box' };
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <g transform="rotate(45 16 16)" fill="#020c2b">
        {/* blade / pen nib: grows on hover */}
        <polygon
          points="16,1 19.5,15 12.5,15"
          className={`${t} origin-bottom scale-y-[0.45] group-hover:scale-y-100 fill-white group-hover:fill-parchment`}
          style={box}
        />
        {/* cross-guard appears on hover */}
        <rect x="9.5" y="15" width="13" height="2.2" rx="1" className={`${t} origin-center scale-x-0 group-hover:scale-x-100`} style={box} />
        {/* pen body / hilt */}
        <rect x="14" y="17.2" width="4" height="10" rx="1.4" />
        <rect x="13.4" y="26" width="5.2" height="3.2" rx="1.2" />
      </g>
    </svg>
  );
}
