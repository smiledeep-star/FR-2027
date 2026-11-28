// src/components/RegistrationClosed.jsx
// The old "ACCESS SEALED" lockdown screen, retheme'd. Shown when REGISTRATION_OPEN = false in RecruitmentForm.jsx
import React from 'react';
import { Lock, ShieldAlert, Scroll } from 'lucide-react';
import TabletShell from './TabletShell';

export default function RegistrationClosed({ onBack }) {
  return (
    <TabletShell onBack={onBack} status="GATES_SEALED" statusColor="text-camp" dot="bg-camp">
      <div className="flex-1 relative z-10 flex flex-col items-center justify-center text-center p-4">

        {/* Lock with orbiting rings */}
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-gold/20 blur-[50px] rounded-full animate-pulse"></div>
          <div className="w-32 h-32 md:w-40 md:h-40 bg-black/40 border-2 border-gold/30 rounded-full flex items-center justify-center relative shadow-[0_0_30px_rgba(255,183,3,0.2)]">
            <Lock className="w-16 h-16 md:w-20 md:h-20 text-gold/90 drop-shadow-[0_0_10px_rgba(255,183,3,0.8)]" />
            <div className="absolute inset-0 rounded-full border border-sea/10 border-t-sea/60 animate-spin-slow"></div>
            <div className="absolute inset-2 rounded-full border border-gold/10 border-b-gold/60 animate-spin-reverse"></div>
          </div>
        </div>

        <h1 className="text-3xl md:text-5xl font-black text-white mb-2 font-heading tracking-wide drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)]">
          THE GATES ARE SEALED
        </h1>

        <div className="flex items-center gap-2 mb-6">
          <ShieldAlert className="w-4 h-4 text-camp" />
          <p className="text-camp text-[10px] md:text-xs font-bold uppercase tracking-[0.3em]">
            REGISTRATION STATUS: CLOSED
          </p>
          <ShieldAlert className="w-4 h-4 text-camp" />
        </div>

        <div className="bg-deep/40 border border-gold/20 p-6 rounded-xl max-w-lg w-full backdrop-blur-sm relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-linear-to-r from-transparent via-gold/60 to-transparent"></div>

          <p className="text-parchment/80 text-sm md:text-base leading-relaxed">
            <span className="text-gold font-bold">THE ORACLE&apos;S DECREE:</span><br />
            The registration window for the Freshers’ Representative Programme has officially closed. All submissions are now safe with the Fates and under review.
            <br /><br />
            Stay tuned for updates regarding the next stages of the recruitment process.
          </p>

          <div className="mt-4 pt-4 border-t border-gold/10 flex justify-between items-center">
            <span className="text-[10px] text-foam/60 uppercase tracking-wider">E-Cell MANIT // {new Date().getFullYear()}</span>
            <Scroll className="w-4 h-4 text-foam/50" />
          </div>
        </div>
      </div>
    </TabletShell>
  );
}

