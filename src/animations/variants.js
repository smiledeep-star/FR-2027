// src/animations/variants.js
// Shared framer-motion variants: this is the "how content pops" layer.
// Swap/tune here and every section updates.

const ease = [0.22, 1, 0.36, 1];

export const viewportOnce = { once: true, amount: 0.25 };

// Container that staggers its children
export const stagger = (gap = 0.12, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: gap, delayChildren: delay } },
});

// "Rises from the water": fades up out of a blur
export const rise = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease } },
};

// Prophecy scroll unrolling top to bottom
export const unroll = {
  hidden: { opacity: 0, clipPath: 'inset(0 0 100% 0)' },
  show: { opacity: 1, clipPath: 'inset(0 0 0% 0)', transition: { duration: 0.9, ease } },
};

// Slide in from left / right (timeline cards)
export const slideIn = (dir = 'left') => ({
  hidden: { opacity: 0, x: dir === 'left' ? -60 : 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.7, ease } },
});

// Water-drop ripple pop (cards, avatars)
export const ripple = {
  hidden: { opacity: 0, scale: 0.85 },
  show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 160, damping: 14 } },
};

// Line that "fills" like rising tide
export const tideFill = {
  hidden: { scaleY: 0, originY: 0 },
  show: { scaleY: 1, transition: { duration: 1.6, ease: 'easeInOut' } },
};
