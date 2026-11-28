// src/components/header.jsx
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Header({ onNavigate, currentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Glass effect on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, target) => {
    e.preventDefault();
    setIsOpen(false);

    if (target === 'register') {
      onNavigate('register');
    } else if (target === 'home') {
      onNavigate('home');
      window.scrollTo(0, 0);
    } else if (target.startsWith('#')) {
      // On the register page: go home first, then scroll
      if (currentPage === 'register') {
        onNavigate('home');
        setTimeout(() => {
          const element = document.querySelector(target);
          if (element) element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        const element = document.querySelector(target);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navLinks = [
    { name: 'HOME', action: 'home' },
    { name: 'ABOUT US', action: '#about-us' },
    { name: 'WHY FR?', action: '#why-fr' },
    { name: 'REGISTRATION', action: 'register' },
    { name: 'GALLERY', action: '#event-gallery' },
  ];

  const isActive = (link) =>
    (currentPage === 'register' && link.action === 'register') ||
    (currentPage === 'home' && link.name === 'HOME');

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled || isOpen
          ? 'bg-abyss/90 backdrop-blur-md py-3 border-gold/20'
          : 'bg-transparent py-5 border-white/10'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">

        {/* Logo */}
        <div
          className="flex items-center gap-2 group cursor-pointer"
          onClick={(e) => handleLinkClick(e, 'home')}
        >
          <Logo />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={(e) => handleLinkClick(e, link.action)}
              className={`text-sm font-bold transition-colors tracking-widest relative group py-2 ${
                isActive(link) ? 'text-gold' : 'text-parchment/80 hover:text-gold'
              }`}
            >
              {link.name}
              <span
                className={`absolute bottom-0 left-0 h-0.5 bg-linear-to-r from-sea to-gold transition-all duration-300 ${
                  isActive(link) ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              ></span>
            </button>
          ))}

          <a
            href="#contact"
            className="px-6 py-2 bg-linear-to-r from-camp to-riptide text-white text-sm font-bold tracking-wider rounded hover:brightness-110 transform hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,107,26,0.45)]"
          >
            CONTACT US
          </a>
        </nav>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-gold transition-colors p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-abyss/95 backdrop-blur-xl border-b border-gold/20 transition-all duration-300 ease-in-out overflow-hidden ${
          isOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col p-6 space-y-4 items-center">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={(e) => handleLinkClick(e, link.action)}
              className="text-white font-bold tracking-widest hover:text-gold transition-colors py-2 w-full text-center border-b border-white/5"
            >
              {link.name}
            </button>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full text-center px-6 py-3 bg-linear-to-r from-camp to-riptide text-white font-bold tracking-wider rounded mt-4"
          >
            CONTACT US
          </a>
        </div>
      </div>
    </motion.header>
  );
}
