// src/components/TabletShell.jsx
// Shared "Oracle's tablet" frame (bronze casing, dark screen, drachma button).
// Replaces the grey tablet from last year; used by the form and the closed screen.
import React from 'react';
import { ArrowLeft } from 'lucide-react';

export default function TabletShell({
  children,
  onBack,
  showBack = true,
  status = 'ORACLE_LINK_ESTABLISHED',
  statusColor = 'text-sea',
  dot = 'bg-sea',
}) {
  return (
    <div className="relative pb-16 w-full max-w-2xl mx-auto">

      {/* Bronze casing */}
      <div className="bg-linear-to-br from-gold via-[#c98a1b] to-camp rounded-[1.5rem] md:rounded-[2.5rem] p-1 md:p-3 shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-b-4 border-r-4 md:border-b-8 md:border-r-8 border-[#8a5a12] relative z-10 transition-all duration-300">

        {/* Top sensors */}
        <div className="absolute top-4 md:top-6 left-1/2 -translate-x-1/2 w-24 md:w-32 h-5 md:h-6 bg-black rounded-full z-20 flex items-center justify-center space-x-3 md:space-x-4">
          <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-sea animate-pulse"></div>
          <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-deep border border-gold/60"></div>
        </div>

        {/* Screen */}
        <div className="bg-black rounded-[1rem] md:rounded-[2rem] border-4 md:border-8 border-[#2a1a05] p-4 md:p-8 min-h-[520px] relative overflow-hidden flex flex-col transition-all duration-300">

          {/* Screen effects */}
          {/* Subtle golden screen texture */}
<div className="absolute inset-0 bg-[linear-gradient(rgba(255,183,3,0.025)_50%,rgba(0,0,0,0)_50%)] z-0 pointer-events-none bg-size-[100%_4px] opacity-40"></div>

{/* Warm ambient glow */}
<div className="absolute inset-0 bg-linear-to-b from-gold/5 to-transparent pointer-events-none"></div>

          {/* Header bar */}
          <div className="relative z-10 flex justify-between items-center mb-4 md:mb-6 pb-4 border-b border-gold/20">
            {showBack && onBack ? (
              <button onClick={onBack} className="flex items-center text-parchment/60 hover:text-gold transition-colors text-xs font-bold tracking-widest uppercase">
                <ArrowLeft className="w-4 h-4 mr-1" /> Back
              </button>
            ) : <div className="w-10"></div>}

            <div className={`text-[9px] md:text-[10px] ${statusColor} font-mono animate-pulse tracking-widest text-right flex items-center gap-2`}>
              <span className={`w-2 h-2 ${dot} rounded-full`}></span>
              {status}
            </div>
          </div>

          {/* Content */}
          {children}

          {/* Bottom decoration */}
          <div className="mt-4 pt-4 border-t border-gold/10 flex justify-center">
            <div className="w-1/3 h-1 bg-gold/20 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Drachma button */}
      <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 z-20">
        <div className="w-10 h-10 md:w-12 md:h-12 rounded-full border-2 border-[#8a5a12] bg-linear-to-br from-gold to-[#c98a1b] shadow-[inset_0_2px_5px_rgba(255,255,255,0.3),0_5px_10px_rgba(0,0,0,0.3)] flex items-center justify-center active:translate-y-0.5 transition-all cursor-pointer">
          <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-[#8a5a12] rounded-full opacity-60"></div>
        </div>
      </div>
    </div>
  );
}
