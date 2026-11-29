// src/components/Registration.jsx
// Page wrapper for the form (reconstructed: original wrapper wasn't shared)
import React from 'react';
import RecruitmentForm from './RecruitmentForm';

export default function Registration({ onBack }) {
  return (
    <section id="registration-area" className="relative min-h-screen pt-28 pb-16 px-4 bg-abyss overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,183,3,0.06),transparent_60%)]"></div>
        <div className="absolute bottom-[10%] right-[-10%] w-[40%] h-[40%] bg-camp/10 rounded-full blur-[120px]"></div>
      </div>
      <div className="relative z-10">
        <RecruitmentForm onBack={onBack} />
      </div>
    </section>
  );
}
