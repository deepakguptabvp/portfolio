import React from "react";
import { motion } from "framer-motion";
import { skills } from "../assets/assets";
import skillsBg from "../assets/skills-bg.jpg";

const Skills = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-24 relative overflow-hidden bg-slate-950"
    >
      {/* Developer Workspace Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none scale-105 opacity-35"
        style={{ backgroundImage: `url(${skillsBg})` }}
      />

      {/* Deep Slate-Indigo Gradient Overlay */}
      <div className="absolute inset-0 bg-linear-to-b from-slate-950/90 via-slate-950/80 to-slate-950/95 backdrop-blur-[2px] pointer-events-none" />

      {/* Subtle Engineering Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.6) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Ambient Purple & Indigo Glows */}
      <div className="absolute -top-24 right-1/4 w-96 h-96 bg-purple/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-10 w-96 h-96 bg-indigo-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block px-3.5 py-1 rounded-full bg-purple/20 border border-purple/30 text-purple-300 text-xs font-bold uppercase tracking-wider mb-3">
            Tech Stack &amp; Tooling
          </span>
          <h2
            id="skills-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight mb-3"
          >
            Technical <span className="text-purple">Skills</span>
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Core technologies, frameworks, and engineering tools I use daily to
            architect scalable production applications.
          </p>
        </div>

        {/* Uniform 2x2 Glassmorphism Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 max-w-5xl mx-auto">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div
                key={index}
                className="bg-slate-900/75 backdrop-blur-md border border-white/10 rounded-3xl p-5 sm:p-7 hover:border-purple/50 hover:bg-slate-900/90 hover:shadow-xl hover:shadow-purple/10 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center gap-4 mb-3.5">
                    <div className="w-12 h-12 rounded-2xl bg-purple/20 border border-purple/25 text-purple-300 flex items-center justify-center text-2xl shrink-0 group-hover:bg-purple group-hover:text-white transition-colors duration-200">
                      <Icon />
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-purple-300 transition-colors duration-200">
                      {skill.title}
                    </h3>
                  </div>
                  <p className="text-slate-300 text-sm leading-relaxed mb-5">
                    {skill.description}
                  </p>
                </div>

                {/* Uniform 3-Column Pill Grid (2 equal rows across all cards) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-4 border-t border-white/10">
                  {skill.tags.map((tech) => (
                    <span
                      key={tech}
                      title={tech}
                      className="px-2.5 py-2 bg-white/5 text-slate-200 rounded-xl text-xs font-semibold border border-white/10 text-center truncate hover:bg-purple hover:text-white hover:border-purple transition-colors duration-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default Skills;
