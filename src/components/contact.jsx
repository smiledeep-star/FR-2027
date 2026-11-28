

// src/components/contact.jsx

import React from "react";
import { motion } from "framer-motion";
import { Linkedin, Mail, Instagram, MessageCircle } from "lucide-react";
import { stagger, ripple, rise, viewportOnce } from "../animations/variants";

const leads = [
  { name: "A", role: "Lead", linkedin: "", mail: "", instagram: "", whatsapp: "" },
  { name: "B", role: "Lead", linkedin: "", mail: "", instagram: "", whatsapp: "" },
  { name: "C", role: "Lead", linkedin: "", mail: "", instagram: "", whatsapp: "" },
  { name: "D", role: "Lead", linkedin: "", mail: "", instagram: "", whatsapp: "" },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full bg-abyss py-24 px-4 relative overflow-hidden"
    >

      {/* Background decor */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: "40px 40px",
        }}
      ></div>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sea/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <motion.div
          variants={rise}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="text-center mb-16"
        >
          <span className="text-gold font-bold tracking-widest uppercase text-sm mb-2 block">
            Send an Iris-Message
          </span>

          <h2 className="text-4xl md:text-5xl font-extrabold text-white font-heading">
            Contact{" "}
            <span className="text-transparent bg-clip-text bg-linear-to-r from-sea to-gold">
              Leads
            </span>
          </h2>
        </motion.div>

        {/* Four Lead Cards */}
        <motion.div
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center w-full mx-auto"
        >
          {leads.map((lead) => (
            <motion.div
              key={lead.name}
              variants={ripple}
              className="relative w-full max-w-xs group"
              whileHover={{ y: -10 }}
            >
              <div className="relative bg-deep/30 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col items-center shadow-xl overflow-hidden group-hover:border-gold/60 transition-colors duration-300">

                <div className="absolute inset-0 bg-linear-to-br from-sea/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* E-Cell Logo */}
                <div className="relative mb-6">
                  <div className="absolute -inset-1 bg-linear-to-r from-sea via-gold to-sea rounded-full opacity-0 group-hover:opacity-100 blur transition-opacity duration-500 animate-spin-slow"></div>

                  <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-gold/30 relative z-10 bg-deep flex items-center justify-center">
                    <img
                      src="/logo.webp"
                      alt="E-Cell MANIT Logo"
                      className="w-full h-full object-contain p-3"
                    />
                  </div>
                </div>

                {/* Lead Name */}
                <h3 className="text-xl font-bold text-white font-heading mb-1 group-hover:text-gold transition-colors">
                  {lead.name}
                </h3>

                <p className="text-sm text-foam/70 font-medium mb-6 uppercase tracking-wider text-center">
                  {lead.role}
                  <span className="block">Team E-cell</span>
                </p>

                {/* Social Links */}
                <div className="flex justify-center gap-4 relative z-20">
                  <SocialLink
                    href={lead.linkedin}
                    icon={Linkedin}
                    color="hover:text-sea hover:border-sea"
                  />

                  <SocialLink
                    href={lead.instagram}
                    icon={Instagram}
                    color="hover:text-camp hover:border-camp"
                  />

                  <SocialLink
                    href={lead.mail}
                    icon={Mail}
                    color="hover:text-gold hover:border-gold"
                  />

                  <SocialLink
                    href={lead.whatsapp}
                    icon={MessageCircle}
                    color="hover:text-foam hover:border-foam"
                  />
                </div>

              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}

// Social Link Component
function SocialLink({ href, icon: Icon, color }) {
  const base =
    "w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-foam/70 transition-all duration-300";

  if (!href) {
    return (
      <span
        className={`${base} opacity-40`}
        title="Link coming soon"
        aria-disabled="true"
      >
        <Icon size={18} />
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} hover:bg-white/10 ${color} hover:scale-110`}
    >
      <Icon size={18} />
    </a>
  );
}
