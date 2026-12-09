import React from "react";
import { Sparkles, ArrowRight, FileText, Target, Briefcase, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import HeroVideo from "../../assets/videos/firstimpression-hero_video.webm";
import { routes } from "../../routes/routes";

export default function Hero({ isSplashFinished = true }) {
  const features = [
    { icon: <Zap className="w-5 h-5 text-[var(--theme-red)]" />, text: "AI Job Tailoring" },
    { icon: <Target className="w-5 h-5 text-[var(--theme-red)]" />, text: "ATS-Friendly Formatting" },
    { icon: <Briefcase className="w-5 h-5 text-[var(--theme-red)]" />, text: "Skill-Gap Insights" },
  ];

  return (
    <section className="relative min-h-screen bg-gray-50 overflow-hidden md:pt-24 flex items-center">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-[500px] h-[500px] bg-[var(--theme-red-light)] rounded-full blur-3xl opacity-50 z-0" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-[400px] h-[400px] bg-red-100 rounded-full blur-3xl opacity-40 z-0" />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 pb-8 lg:px-12 relative z-10 w-full">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          {/* Left Text Content */}
          <motion.div
            initial={false}
            animate={
              isSplashFinished
                ? { opacity: 1, x: 0 }
                : { opacity: 0.99, x: 0 }
            }
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left pt-10 lg:pt-0"
          >
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-red-50 border border-red-100 text-[var(--theme-red-hover)] font-semibold text-sm mb-6">
              <Sparkles className="w-4 h-4 text-[var(--theme-red)]" />
              <span>FirstImpression AI Resume Builder</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900 leading-[1.15] mb-6">
              Build an{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)]">
                ATS-Friendly Resume
              </span>{" "}
              with AI
            </h1>

            <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
              Create tailored resumes, analyze job descriptions, identify skill gaps and improve your resume with AI. Maintain separate versions for different roles and export clean PDFs online.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-4 w-full sm:w-auto">
              <Link
                to={routes.RESUME}
                className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)] text-white rounded-full font-semibold text-base whitespace-nowrap shrink-0 hover:shadow-lg hover:shadow-red-500/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Build My Resume</span>
                <ArrowRight size={18} className="shrink-0" />
              </Link>
              <Link
                to={routes.TEMPLATES}
                className="w-full sm:w-auto px-7 py-3.5 bg-white text-gray-900 border border-gray-200 rounded-full font-semibold text-base whitespace-nowrap shrink-0 hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <FileText size={18} className="text-gray-500 shrink-0" />
                <span>View Templates</span>
              </Link>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-sm font-medium text-gray-600">
              <Link
                to={routes.FEATURES}
                className="text-[var(--theme-red)] hover:underline"
              >
                Explore AI resume optimization features
              </Link>
              <span className="text-gray-300" aria-hidden="true">•</span>
              <Link
                to={routes.PRICING}
                className="text-gray-700 hover:text-[var(--theme-red)] hover:underline"
              >
                View Free Basic Plan &amp; AI limits
              </Link>
            </div>

            <div className="mt-10 pt-8 border-t border-gray-200 flex flex-wrap justify-center lg:justify-start gap-6 sm:gap-8">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center">
                    {feature.icon}
                  </div>
                  <span className="font-medium text-gray-600">{feature.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Video Content */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-12 lg:mt-0">
            <div className="relative w-full max-w-[280px] sm:max-w-[340px] lg:max-w-md xl:max-w-[440px]">
              <div className="absolute top-10 -left-10 w-32 h-32 sm:w-48 sm:h-48 bg-yellow-400 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob" />
              <div className="absolute top-10 -right-10 w-32 h-32 sm:w-48 sm:h-48 bg-pink-400 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-2000" />
              <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-32 h-32 sm:w-48 sm:h-48 bg-red-400 rounded-full mix-blend-multiply filter blur-2xl opacity-30 animate-blob animation-delay-4000" />

              <video
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                poster="/hero-poster.webp"
                aria-label="FirstImpression AI resume builder live editing preview"
                className="relative z-10 w-full aspect-[3/4] sm:aspect-[9/16] lg:aspect-[9/16] rounded-[2rem] shadow-2xl border border-white/50 object-cover bg-slate-900"
              >
                <source src={HeroVideo} type="video/webm" />
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
