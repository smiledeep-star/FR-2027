// src/components/MistPreloader.jsx
// "The Mist lifts": a short fog screen, shown once per session, then it clears to reveal the hero.
import React, { useEffect, useRef, useState } from 'react';
import Trident from './Trident';

function shouldSkip() {
  try { if (sessionStorage.getItem('fr-mist')) return true; } catch { /* storage unavailable */ }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function MistPreloader({ onLift }) {
  const [skipped] = useState(shouldSkip);
  const [phase, setPhase] = useState(skipped ? 'done' : 'show'); // show -> lift -> done
  const liftRef = useRef(onLift);
  useEffect(() => { liftRef.current = onLift; });

  useEffect(() => {
    if (skipped) { liftRef.current?.(); return; }
    const t1 = setTimeout(() => { setPhase('lift'); liftRef.current?.(); }, 1500);
    const t2 = setTimeout(() => {
      setPhase('done');
      try { sessionStorage.setItem('fr-mist', '1'); } catch { /* ignore */ }
    }, 2500);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [skipped]);

  if (phase === 'done') return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] bg-abyss flex items-center justify-center overflow-hidden transition-all duration-1000 ease-out ${
        phase === 'lift' ? 'opacity-0 scale-110 blur-md pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* drifting fog */}
      <div className="absolute -left-1/4 top-1/4 w-[80%] h-[50%] rounded-full bg-sea/15 blur-[90px] animate-float-slow"></div>
      <div className="absolute -right-1/4 bottom-1/4 w-[70%] h-[50%] rounded-full bg-foam/15 blur-[100px] animate-float-delayed"></div>
      <div className="absolute left-1/4 bottom-0 w-[60%] h-[40%] rounded-full bg-tide/20 blur-[90px] animate-float-slow"></div>

      <div className="relative flex flex-col items-center gap-4">
        <div className="w-10 h-24 animate-tide-glow rounded-full">
          <Trident className="w-full h-full" />
        </div>
        <p className="font-heading text-gold tracking-[0.4em] text-xs uppercase animate-pulse">The Mist is lifting</p>
      </div>
    </div>
  );
}
