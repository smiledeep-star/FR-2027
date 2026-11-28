
import React from "react";
import { motion } from "framer-motion";
import {
  Linkedin,
  Mail,
  Instagram,
  MessageCircle,
} from "lucide-react";
import {
  stagger,
  ripple,
  rise,
  viewportOnce,
} from "../animations/variants";

const leads = [
  {
    name: "Prakriti Bhawsar",
    role: "Event Manager",
    image: "/prakriti.jpeg",
    linkedin: "https://www.linkedin.com/in/prakarti-bhawsar-aa51393a3?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    mail: "Prakartibhawsar@gmail.com",
    instagram:
      "https://www.instagram.com/prakartibhawsar?utm_source=qr&gwpx=MWU2ZzgyMnM4eWZ3dw==",
    whatsapp: "919521499077",
  },
  {
    name: "Priyanshi Yadav",
    role: "Event Manager",
    image: "/priyanshi.jpeg",
    linkedin:
      "https://www.linkedin.com/in/priyanshi-yadav-30a26a375?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    mail: "ypriyanshi216@gmail.com",
    instagram:
      "https://www.instagram.com/priyanshiyadav4657?dmpr=djBrcG82Nzhlc2sw",
    whatsapp: "918349207114",
  },
  {
    name: "Samarth Pratap Singh",
    role: "Event Manager",
    image: "/samarth.jpeg",
    linkedin:
      "https://www.linkedin.com/in/samarth-pratap-singh-a5620b410?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    mail: "samarth252627@gmail.com",
    instagram:
      "https://www.instagram.com/samarthh_p.s?utm_source=qr&hvrq=MWx3cXF0NDUxcnB4OQ==",
    whatsapp: "918349977727",
  },
  {
    name: "Smiledeep Kaur",
    role: "Web Developer",
    image: "/smile.jpeg",
    linkedin:
      "https://www.linkedin.com/in/smiledeep-kaur-6467303ab?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    mail: "smiledeepk5@gmail.com",
    instagram:
      "https://www.instagram.com/smiledeep_.56?avpt=MW5hc3VlZWN3YWZydg==",
    whatsapp: "919872710634",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="w-full bg-abyss py-24 px-4 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sea/10 rounded-full blur-[120px] pointer-events-none" />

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

        {/* Contact cards */}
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
              whileHover={{ y: -10 }}
              className="relative w-full max-w-xs group"
            >
              <div className="relative h-full bg-deep/30 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col items-center shadow-xl overflow-hidden group-hover:border-gold/60 transition-colors duration-300">
                {/* Hover glow */}
                <div className="absolute inset-0 bg-linear-to-br from-sea/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Profile photo */}
                <div className="relative mb-6">
                  <div className="absolute -inset-1 bg-linear-to-r from-sea via-gold to-sea rounded-full opacity-0 group-hover:opacity-100 blur transition-opacity duration-500" />

                  <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-gold/40 relative z-10 bg-deep">
                    <img
                      src={lead.image}
                      alt={lead.name}
                      className="w-full h-full object-cover object-center"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Name */}
                <h3 className="text-xl font-bold text-white font-heading mb-1 text-center group-hover:text-gold transition-colors">
                  {lead.name}
                </h3>

                {/* Role */}
                <p className="text-sm text-foam/70 font-medium mb-6 uppercase tracking-wider text-center">
                  {lead.role}
                  <span className="block">Team E-Cell</span>
                </p>

                {/* Social links */}
                <div className="flex justify-center gap-3 relative z-20 mt-auto">
                  <SocialLink
                    href={lead.linkedin}
                    icon={Linkedin}
                    color="hover:text-sea hover:border-sea"
                    label="LinkedIn"
                  />

                  <SocialLink
                    href={lead.instagram}
                    icon={Instagram}
                    color="hover:text-camp hover:border-camp"
                    label="Instagram"
                  />

                  <SocialLink
                    href={lead.mail ? `mailto:${lead.mail}` : ""}
                    icon={Mail}
                    color="hover:text-gold hover:border-gold"
                    label="Email"
                  />

                  <SocialLink
                    href={
                      lead.whatsapp
                        ? `https://wa.me/${lead.whatsapp}`
                        : ""
                    }
                    icon={MessageCircle}
                    color="hover:text-foam hover:border-foam"
                    label="WhatsApp"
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

// Social link component
function SocialLink({ href, icon: Icon, color, label }) {
  const base =
    "w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-foam/70 transition-all duration-300";

  if (!href) {
    return (
      <span
        className={`${base} opacity-40`}
        title={`${label} link unavailable`}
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
      aria-label={label}
      title={label}
      className={`${base} hover:bg-white/10 ${color} hover:scale-110`}
    >
      <Icon size={18} />
    </a>
  );
}
