import React from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Play, Bot, Layers, UserCheck, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { routes } from "../../routes/routes";
import { ssrInitial } from "../../utils/ssrMotion";

const highlights = [
  { icon: Bot, label: "Job Description Analysis" },
  { icon: Layers, label: "Live Resume Studio" },
  { icon: UserCheck, label: "Master Profile Reuse" },
  { icon: ShieldCheck, label: "Skill-Gap & Keyword Tools" },
];

export default function FeaturesHero() {
  const scrollToVideo = () => {
    const el = document.getElementById("features-video");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-gradient-to-b from-red-50/40 via-white to-gray-50 overflow-hidden">
      <div className="absolute top-0 right-1/4 -mt-20 w-[500px] h-[500px] bg-red-100 rounded-full blur-3xl opacity-50 pointer-events-none -z-10" />
      <div className="absolute top-1/3 left-0 -ml-24 w-[400px] h-[400px] bg-orange-100 rounded-full blur-3xl opacity-40 pointer-events-none -z-10" />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center flex flex-col items-center">
        <motion.div
          initial={ssrInitial({ opacity: 0, y: -12 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-200/70 text-[var(--theme-red-hover)] font-semibold text-xs sm:text-sm mb-6 shadow-xs"
        >
          <Sparkles className="w-4 h-4 text-[var(--theme-red)]" />
          <span>FirstImpression AI Resume Builder Features</span>
        </motion.div>

        <motion.h1
          initial={ssrInitial({ opacity: 0, y: 18 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-gray-900 max-w-4xl leading-[1.15]"
        >
          Everything You Need to{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)]">
            Build a Better Resume
          </span>
        </motion.h1>

        <motion.p
          initial={ssrInitial({ opacity: 0, y: 18 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-lg sm:text-xl text-gray-600 max-w-2xl leading-relaxed"
        >
          Explore FirstImpression&apos;s connected tools for building ATS-friendly resumes, analyzing job descriptions, uncovering skill gaps, and exporting tailored PDFs.
        </motion.p>

        <motion.div
          initial={ssrInitial({ opacity: 0, y: 16 })}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 w-full sm:w-auto"
        >
          <Link
            to={routes.RESUME}
            className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)] hover:opacity-95 text-white rounded-full font-bold text-sm sm:text-base whitespace-nowrap shrink-0 shadow-lg hover:shadow-red-500/25 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <span>Create Resume Online</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
          <button
            type="button"
            onClick={scrollToVideo}
            className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-gray-50 text-gray-800 border border-gray-200 rounded-full font-bold text-sm sm:text-base whitespace-nowrap shrink-0 transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <Play className="w-4 h-4 text-[var(--theme-red)] fill-current shrink-0" />
            <span>Watch Demo</span>
          </button>
        </motion.div>

        <div className="mt-14 pt-8 border-t border-gray-200/70 w-full max-w-3xl flex flex-wrap justify-center items-center gap-3 sm:gap-6">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-white border border-gray-200/80 shadow-xs text-xs font-semibold text-gray-700"
            >
              <item.icon className="w-4 h-4 text-[var(--theme-red)]" />
              <span>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
