
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User,
  Mail,
  MessageCircle,
  CheckCircle,
  Loader2,
  Users,
  GraduationCap,
  BookOpen,
  HelpCircle,
  Briefcase
} from 'lucide-react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import TabletShell from './TabletShell';
import RegistrationClosed from './RegistrationClosed';
import { rise } from '../animations/variants';

/* ---------------- CONFIGURATION ---------------- */

const REGISTRATION_OPEN = true;

const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

/* ---------------- REUSABLE FIELDS ---------------- */

const InputField = ({ icon: Icon, label, textArea = false, ...props }) => (
  <div className="group w-full">
    <label className="text-gold text-[10px] font-bold uppercase tracking-widest ml-1 mb-1 block opacity-70 group-focus-within:opacity-100 transition-opacity">
      {label}
    </label>

    <div className={`flex bg-black/40 border border-white/10 rounded-xl focus-within:border-gold focus-within:bg-black/60 focus-within:shadow-[0_0_15px_rgba(255,183,3,0.2)] transition-all duration-300 p-3 relative overflow-hidden ${textArea ? 'h-32 items-start' : 'items-center'}`}>

      {/* Warm golden focus glow */}
      <div className="absolute inset-0 bg-linear-to-r from-gold/10 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />

      <Icon className={`text-foam/50 w-5 h-5 mr-3 group-focus-within:text-gold transition-colors relative z-10 shrink-0 ${textArea ? 'mt-1' : ''}`} />

      {textArea ? (
        <textarea
          {...props}
          className="bg-transparent border-none text-white w-full h-full focus:outline-none font-bold placeholder-foam/30 relative z-10 min-w-0 resize-none py-1 custom-scrollbar leading-relaxed"
        />
      ) : (
        <input
          {...props}
          className="bg-transparent border-none text-white w-full focus:outline-none font-bold placeholder-foam/30 relative z-10 min-w-0"
        />
      )}
    </div>
  </div>
);

const SelectField = ({ icon: Icon, label, options = [], ...props }) => (
  <div className="group w-full">
    <label className="text-gold text-[10px] font-bold uppercase tracking-widest ml-1 mb-1 block opacity-70 group-focus-within:opacity-100 transition-opacity">
      {label}
    </label>

    <div className="flex bg-black/40 border border-white/10 rounded-xl focus-within:border-gold focus-within:bg-black/60 focus-within:shadow-[0_0_15px_rgba(255,183,3,0.2)] transition-all duration-300 p-3 relative overflow-hidden items-center">

      {/* Warm golden focus glow */}
      <div className="absolute inset-0 bg-linear-to-r from-gold/10 to-transparent opacity-0 group-focus-within:opacity-100 transition-opacity pointer-events-none" />

      <Icon className="text-foam/50 w-5 h-5 mr-3 group-focus-within:text-gold transition-colors relative z-10 shrink-0" />

      <select
        {...props}
        className="bg-transparent border-none text-white w-full focus:outline-none font-bold relative z-10 min-w-0 appearance-none cursor-pointer"
      >
        <option value="" disabled className="bg-black text-foam/60">
          {props.placeholder}
        </option>

        {options.map((opt) => (
          <option key={opt} value={opt} className="bg-black text-white">
            {opt}
          </option>
        ))}
      </select>

      <div className="text-gold/60 absolute right-3 pointer-events-none text-xs">
        ▼
      </div>
    </div>
  </div>
);

/* ---------------- FORM OPTIONS ---------------- */

const branchOptions = [
  "Computer Science & Engineering",
  "Electronics & Communication Engineering",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Chemical Engineering",
  "Materials Science & Metallurgical Engineering",
  "Mathematics & Data Science",
  "Energy and Electrical Vehicles Engineering",
  "Engineering and Computational Mechanics",
  "Architecture",
  "Planning",
];

const sectionOptions = [
  "A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
  "Architecture - A",
  "Architecture - B",
  "Planning"
];

const initialFormState = {
  name: '',
  email: '',
  whatsapp: '',
  branch: '',
  section: '',
  scholar_number: '',
  why: '',
  experience: '',
  website: '',
};

/* ---------------- MAIN COMPONENT ---------------- */

export default function RecruitmentForm({ onBack }) {

  const [loading, setLoading] = useState(false);
  const [submittedName, setSubmittedName] = useState(null);
  const [formData, setFormData] = useState(initialFormState);

  if (!REGISTRATION_OPEN) {
    return <RegistrationClosed onBack={onBack} />;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const resetForm = () => {
    setFormData(initialFormState);
    setSubmittedName(null);
  };

  const sendToGoogleSheets = async (data) => {
    if (!GOOGLE_SCRIPT_URL) {
      throw new Error('VITE_GOOGLE_SCRIPT_URL is not set');
    }

    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      body: new URLSearchParams(data)
    });

    return await response.json();
  };

  /* ---------------- VALIDATION ---------------- */

  const validateForm = (data) => {

    const clean = (str) =>
      (str !== null && str !== undefined)
        ? String(str).trim()
        : "";

    const emailRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

    if (!emailRegex.test(clean(data.email))) {
      toast.error("MONSTER ALERT: Invalid Email Format!");
      return false;
    }

    const phoneRegex = /^\d{10}$/;

    if (!phoneRegex.test(clean(data.whatsapp))) {
      toast.warn("Whatsapp number must be exactly 10 digits (0-9 only).");
      return false;
    }

    if (
      !clean(data.name) ||
      !clean(data.branch) ||
      !clean(data.section) ||
      !clean(data.why) ||
      !clean(data.scholar_number)
    ) {
      toast.error("INCOMPLETE DATA: Please fill in all required fields.");
      return false;
    }

    return true;
  };

  /* ---------------- DIRECT REGISTRATION ---------------- */

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading || !validateForm(formData)) return;

    setLoading(true);

    try {
      const response = await sendToGoogleSheets({
        action: 'submit_form',
        name: formData.name.trim(),
        email: formData.email.trim(),
        whatsapp: formData.whatsapp.trim(),
        branch: formData.branch,
        section: formData.section,
        scholar_number: formData.scholar_number.trim(),
        why: formData.why.trim(),
        experience: formData.experience.trim(),
        website: formData.website,
      });

      if (response.status === 'success') {
        setSubmittedName(formData.name.trim());

        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

        toast.success("WELCOME TO CAMP. Registration received.");

      } else {
        toast.error(
          response.message || "Something went wrong. Please try again."
        );
      }

    } catch (error) {

      console.error("Error saving data", error);

      if (String(error.message).includes('VITE_GOOGLE_SCRIPT_URL')) {
        toast.error("Registration isn't connected to the sheet yet (site setup pending).");
      } else {
        toast.error("Quest Failed! Check your internet and try again.");
      }

    } finally {
      setLoading(false);
    }
  };

  const done = submittedName !== null;

  /* ---------------- UI ---------------- */

  return (
    <>

      <ToastContainer
        position="top-center"
        style={{ top: "80px" }}
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />

      <TabletShell
        onBack={onBack}
        showBack={!done}
        status={done ? 'PROPHECY_SEALED' : 'ORACLE_LINK_ESTABLISHED'}
        statusColor="text-gold"
        dot="bg-gold"
      >

        <div className="flex-1 relative z-10 overflow-y-auto custom-scrollbar">

          {/* REGISTRATION FORM */}

          {!done && (
            <motion.div
              key="form"
              variants={rise}
              initial="hidden"
              animate="show"
              className="space-y-5 md:space-y-6"
            >

              <div className="text-center">

                <h2 className="text-2xl md:text-3xl font-bold text-white mb-1 font-heading tracking-wide">
                  UNLOCK YOUR DEMIGOD ARENA
                </h2>

                <p className="text-foam/60 text-[10px] md:text-xs uppercase tracking-[0.2em]">
                  Enter your details to join camp
                </p>

              </div>

              <form
                onSubmit={handleSubmit}
                className="space-y-4 px-1"
              >

                <InputField
                  icon={User}
                  label="Full Name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Name"
                />

                <InputField
                  icon={Mail}
                  label="Email Address"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email Address"
                />

                <InputField
                  icon={MessageCircle}
                  label="Whatsapp Number"
                  type="text"
                  inputMode="numeric"
                  maxLength={10}
                  name="whatsapp"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  required
                  placeholder="Whatsapp Number"
                />

                <div className="flex flex-col md:flex-row gap-4">

                  <SelectField
                    icon={GraduationCap}
                    label="Branch"
                    name="branch"
                    value={formData.branch}
                    onChange={handleChange}
                    required
                    placeholder="Select Branch"
                    options={branchOptions}
                  />

                  <SelectField
                    icon={Users}
                    label="Section"
                    name="section"
                    value={formData.section}
                    onChange={handleChange}
                    required
                    placeholder="Select Section"
                    options={sectionOptions}
                  />

                </div>

                <InputField
                  icon={BookOpen}
                  label="Scholar Number"
                  type="text"
                  inputMode="numeric"
                  name="scholar_number"
                  value={formData.scholar_number}
                  onChange={handleChange}
                  required
                  placeholder="Scholar Number"
                />

                <InputField
                  icon={HelpCircle}
                  label="Why to become a FR?"
                  textArea={true}
                  name="why"
                  value={formData.why}
                  onChange={handleChange}
                  required
                  placeholder="Why do you want to apply?"
                />

                <InputField
                  icon={Briefcase}
                  label="Past Experience"
                  textArea={true}
                  name="experience"
                  value={formData.experience}
                  onChange={handleChange}
                  required
                  placeholder="Any past experience?"
                />

                {/* Hidden bot protection field */}

                <input
                  type="text"
                  name="website"
                  value={formData.website}
                  onChange={handleChange}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute left-[-9999px] w-px h-px opacity-0"
                />

                {/* SUBMIT BUTTON */}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-linear-to-r from-gold to-camp hover:brightness-110 text-abyss font-extrabold py-4 rounded-xl mt-4 shadow-[0_0_20px_rgba(255,183,3,0.4)] active:scale-[0.98] transition-all flex justify-center items-center uppercase tracking-widest text-sm border border-gold/40 disabled:opacity-50 disabled:cursor-not-allowed group relative overflow-hidden"
                >

                  <div className="absolute inset-0 bg-white/25 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />

                  <span className="relative flex items-center gap-2">
                    {loading
                      ? <Loader2 className="animate-spin w-5 h-5" />
                      : "Submit Registration"}
                  </span>

                </button>

              </form>

            </motion.div>
          )}

          {/* SUCCESS SCREEN */}

          {done && (
            <motion.div
              key="done"
              variants={rise}
              initial="hidden"
              animate="show"
              className="flex flex-col items-center justify-center text-center min-h-[420px] px-4"
            >

              <div className="relative mb-6">

                <div className="absolute inset-0 bg-gold/30 blur-2xl rounded-full" />

                <div className="relative inline-flex items-center justify-center p-5 bg-gold/10 rounded-full ring-1 ring-gold/50">
                  <CheckCircle className="text-gold w-14 h-14" />
                </div>

              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-white font-heading tracking-wide mb-3">
                REGISTRATION SUCCESSFUL
              </h2>

              <p className="text-parchment/80 max-w-md leading-relaxed">
                Welcome to camp,{' '}
                <span className="text-gold font-bold">
                  {submittedName}
                </span>
                ! Your application has been received. We'll reach out with the next steps.
              </p>

              <div className="flex justify-center mt-8 w-full">

                <button
                  type="button"
                  onClick={onBack}
                  className="px-8 py-3 rounded-full text-xs font-bold uppercase tracking-wider bg-linear-to-r from-gold to-camp text-abyss hover:brightness-110 transition"
                >
                  Back to Home
                </button>

              </div>

            </motion.div>
          )}

        </div>

      </TabletShell>

    </>
  );
}

