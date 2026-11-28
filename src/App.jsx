// src/App.jsx
// Reconstructed: single-page app that swaps 'home' and 'register' via state (same pattern the Header/Hero expect)
import React, { useState, useEffect } from 'react';
import Header from './components/header';
import Hero from './components/hero';
import About from './components/about';
import RecruitmentTimeline from './components/timeline';
import Gallery from './components/gallery';
import Faq from './components/Faq';
import Contact from './components/contact';
import Footer from './components/footer';
import Registration from './components/Registration';
import MistPreloader from './components/MistPreloader';
import GreekKey from './components/GreekKey';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [ready, setReady] = useState(false); // becomes true when the mist lifts

  // Start each page at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  return (
    <div className="min-h-screen bg-abyss text-parchment font-body">
      <MistPreloader onLift={() => setReady(true)} />

      <Header onNavigate={setCurrentPage} currentPage={currentPage} />

      {currentPage === 'home' ? (
        <main>
          <Hero onNavigate={setCurrentPage} ready={ready} />
          <GreekKey className="bg-abyss py-2" />
          <About />
          <RecruitmentTimeline />
          <GreekKey className="bg-abyss py-2" />
          <Gallery />
          <Faq />
          <Contact />
        </main>
      ) : (
        <main>
          <Registration onBack={() => setCurrentPage('home')} />
        </main>
      )}

      <GreekKey className="bg-abyss py-2" />
      <Footer />
    </div>
  );
}
