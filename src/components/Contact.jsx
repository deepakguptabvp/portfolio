import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FaArrowRight,
  FaCheck,
  FaCopy,
  FaDownload,
  FaEnvelope,
  FaExternalLinkAlt,
  FaGithub,
  FaLinkedin,
  FaMapMarkerAlt,
  FaPhone,
} from "react-icons/fa";
import resume from "../assets/DeepakGupta_React_FrontendDeveloper.pdf";

const RELOCATION_HUBS = [
  "Remote",
  "Delhi",
  "Gurgaon",
  "Noida",
  "Bangalore",
  "Pune",
];

const Contact = () => {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = (text, fieldName) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const contactChannels = [
    {
      id: "email",
      label: "Email",
      value: "deepakgupta.150743@gmail.com",
      copyValue: "deepakgupta.150743@gmail.com",
      href: "mailto:deepakgupta.150743@gmail.com",
      icon: FaEnvelope,
    },
    {
      id: "phone",
      label: "Phone / WhatsApp",
      value: "(+91) 9643080715",
      copyValue: "+919643080715",
      href: "tel:+919643080715",
      icon: FaPhone,
    },
    {
      id: "location",
      label: "Location",
      value: "New Delhi, India",
      href: "https://maps.google.com/?q=New+Delhi,+India",
      external: true,
      icon: FaMapMarkerAlt,
    },
  ];

  const socialProfiles = [
    {
      name: "GitHub",
      handle: "@deepakguptabvp",
      href: "https://github.com/deepakguptabvp?tab=repositories",
      icon: FaGithub,
      hoverClass: "hover:border-slate-900 hover:bg-slate-900 hover:text-white",
    },
    {
      name: "LinkedIn",
      handle: "deepakgupta1597",
      href: "https://www.linkedin.com/in/deepakgupta1597/",
      icon: FaLinkedin,
      hoverClass: "hover:border-[#0077b5] hover:bg-[#0077b5] hover:text-white",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-24 relative overflow-hidden bg-white border-t border-slate-200/70"
    >
      {/* Subtle Ambient Accent Glows */}
      <div className="absolute -top-24 -left-24 w-80 h-80 bg-purple/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Available for Opportunities</span>
          </div>

          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight mb-4"
          >
            Let's Build Something{" "}
            <span className="text-purple">Remarkable</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Whether you're hiring for a Frontend / Full Stack Engineer role or
            need scalable React &amp; Next.js architecture — let's connect.
          </p>
        </div>

        {/* 2-Column Bento Contact Layout */}
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Column: Direct Contact Channels + Availability */}
          <div className="lg:col-span-7 bg-dark-200/70 border border-slate-200/90 rounded-3xl p-5 sm:p-8 flex flex-col justify-between gap-6 shadow-xs">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <p className="text-xs font-bold uppercase tracking-wider text-purple">
                  Direct Channels
                </p>
                <span className="text-xs font-semibold text-slate-500">
                  Response time: &lt; 24 hrs
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                Open to Frontend &amp; Full Stack Roles
              </h3>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {RELOCATION_HUBS.map((hub) => (
                  <span
                    key={hub}
                    className="px-2.5 py-1 rounded-md bg-white border border-slate-200/80 text-slate-600 text-xs font-medium"
                  >
                    {hub}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              {contactChannels.map((channel) => {
                const Icon = channel.icon;
                const isCopied = copiedField === channel.id;

                return (
                  <div
                    key={channel.id}
                    className="bg-white border border-slate-200/90 rounded-2xl p-3.5 sm:p-4 flex items-center justify-between gap-3 hover:border-purple/40 hover:shadow-sm transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-purple/10 text-purple flex items-center justify-center text-base sm:text-lg shrink-0 group-hover:bg-purple group-hover:text-white transition-colors duration-200">
                        <Icon />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                          {channel.label}
                        </p>
                        <a
                          href={channel.href}
                          target={channel.external ? "_blank" : undefined}
                          rel={
                            channel.external ? "noopener noreferrer" : undefined
                          }
                          className="text-sm sm:text-base font-bold text-slate-800 hover:text-purple truncate block transition-colors"
                        >
                          {channel.value}
                        </a>
                      </div>
                    </div>

                    {channel.copyValue ? (
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(channel.copyValue, channel.id)
                        }
                        title={`Copy ${channel.label}`}
                        className="px-3 py-2 rounded-lg border border-slate-200 text-slate-600 hover:border-purple hover:text-purple hover:bg-purple/5 transition-all duration-200 shrink-0 cursor-pointer text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        {isCopied ? (
                          <span className="inline-flex items-center gap-1.5 text-emerald-600 font-bold">
                            <FaCheck /> Copied
                          </span>
                        ) : (
                          <>
                            <FaCopy />
                            <span className="hidden sm:inline">Copy</span>
                          </>
                        )}
                      </button>
                    ) : (
                      <a
                        href={channel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        title="Open in Google Maps"
                        className="px-3 py-2 rounded-lg border border-slate-200 text-slate-600 hover:border-purple hover:text-purple hover:bg-purple/5 transition-all duration-200 shrink-0 text-xs font-semibold inline-flex items-center gap-1.5"
                      >
                        <FaExternalLinkAlt className="text-[11px]" />
                        <span className="hidden sm:inline">Maps</span>
                      </a>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Resume & Social Profiles */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Dark Contrast CTA Card */}
            <div className="relative overflow-hidden rounded-3xl bg-slate-900 text-white p-6 sm:p-8 flex flex-col justify-between flex-1 shadow-xl">
              <div className="absolute -top-16 -right-16 w-48 h-48 bg-purple/30 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 border border-white/15 text-purple-200 text-xs font-semibold mb-4">
                  3.5+ Years Experience
                </span>
                <h3 className="text-2xl font-extrabold leading-snug mb-2">
                  Ready to Contribute From Day One
                </h3>
                <p className="text-slate-300 text-sm leading-relaxed mb-6">
                  React.js, Next.js, TypeScript, Micro Frontends &amp; scalable
                  REST/Fullstack architectures. Grab my latest resume or drop a
                  direct email.
                </p>
              </div>

              <div className="relative z-10 space-y-3">
                <a
                  href={resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-linear-to-r from-purple to-indigo-600 hover:from-purple-dark hover:to-indigo-700 text-white font-semibold text-sm shadow-lg shadow-purple/30 transition-all duration-200"
                >
                  <FaDownload className="text-sm" />
                  <span>Download Resume</span>
                </a>
                <a
                  href="mailto:deepakgupta.150743@gmail.com"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm transition-all duration-200"
                >
                  <span>Send Direct Email</span>
                  <FaArrowRight className="text-xs" />
                </a>
              </div>
            </div>

            {/* Social Links Grid */}
            <div className="grid grid-cols-2 gap-3">
              {socialProfiles.map((profile) => {
                const Icon = profile.icon;
                return (
                  <a
                    key={profile.name}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`bg-dark-200/70 border border-slate-200/90 rounded-2xl p-4 flex items-center gap-3 text-slate-800 transition-all duration-200 group ${profile.hoverClass}`}
                  >
                    <Icon className="text-xl shrink-0" />
                    <div className="min-w-0">
                      <p className="text-sm font-bold leading-tight">
                        {profile.name}
                      </p>
                      <p className="text-[11px] opacity-70 truncate">
                        {profile.handle}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
