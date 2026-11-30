// src/components/footer.jsx
import React from "react";
import { Linkedin, Twitter, Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
  const navLinks = [
    { name: "About", href: "#about-us" },
    { name: "Gallery", href: "#event-gallery" },
    { name: "Events", href: "#why-fr" },
    { name: "Contact", href: "#contact" },
  ];

  const socials = [
    { icon: Linkedin, href: "https://www.linkedin.com/company/ecell-manit/", label: "LinkedIn" },
    { icon: Twitter, href: "https://x.com/ecell_nitb", label: "Twitter" },
    { icon: Instagram, href: "https://www.instagram.com/ecell_nitb/", label: "Instagram" },
  ];

  return (
    <footer className="relative bg-abyss border-t border-gold/10 pt-16 pb-8 overflow-hidden">

      {/* Background effects */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
           style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '32px 32px' }}>
      </div>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-px bg-linear-to-r from-transparent via-gold/60 to-transparent"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">

          {/* LEFT: Map */}
          <div className="w-full h-64 lg:h-80 rounded-2xl overflow-hidden border border-gold/20 shadow-[0_0_30px_rgba(0,0,0,0.3)] relative group bg-deep/30">
            <div className="absolute inset-0 bg-abyss/40 pointer-events-none mix-blend-multiply z-10 group-hover:bg-transparent transition-all duration-500"></div>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3666.7467611771244!2d77.40177087554915!3d23.21589777903877!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x397c42e64b7279e1%3A0x2b8b11cf5f7e585e!2sRolta%20Incubation%20Center!5e0!3m2!1sen!2sin!4v1757606512962!5m2!1sen!2sin"
              title="E-Cell location"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(90%)' }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="opacity-70 group-hover:opacity-100 transition-opacity duration-300"
            ></iframe>
          </div>

          {/* RIGHT: Content */}
          <div className="text-center lg:col-span-2 lg:pl-10">

            <div className="flex flex-col items-center mb-8">
              <img
  src="/eventgallery/logo.webp"
  alt="E-Cell Logo"
  className="w-20 h-20 mb-2 object-contain"
/>
              <h2 className="text-3xl font-bold text-white font-heading tracking-wide">
                E-CELL NIT BHOPAL
              </h2>
              <p className="text-gold mt-2 text-sm uppercase tracking-[0.2em] font-semibold">
                Where innovation meets ambition
              </p>
            </div>

            <nav className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-parchment/70 hover:text-gold transition-colors text-sm font-medium uppercase tracking-wider relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gold transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>

            <div className="flex justify-center gap-6 mb-8">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-foam/80 hover:bg-gold hover:text-abyss hover:-translate-y-1 transition-all duration-300 border border-white/10 hover:border-gold shadow-lg shadow-transparent hover:shadow-gold/30"
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>

            <div className="flex flex-col md:flex-row justify-center items-center gap-6 text-parchment/70 text-sm mb-10">
              <div className="flex items-center gap-2 hover:text-gold transition-colors group">
                <Mail size={16} className="text-sea group-hover:scale-110 transition-transform" />
                <a href="mailto:contact@ecellnitb.com">contact@ecellnitb.com</a>
              </div>
              <div className="hidden md:block w-1 h-1 bg-gold/50 rounded-full"></div>
              <div className="flex items-center gap-2 hover:text-gold transition-colors group">
                <Phone size={16} className="text-sea group-hover:scale-110 transition-transform" />
                <a href="tel:+917000616813">+91 7000616813</a>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10">
              <p className="text-parchment/50 text-xs">
                &copy; {new Date().getFullYear()} Entrepreneurship Cell, MANIT Bhopal. All Rights Reserved.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
