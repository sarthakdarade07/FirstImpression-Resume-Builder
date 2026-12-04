import React from "react";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { routes } from "../../routes/routes";

export default function FeaturesCta() {
  return (
    <section className="py-20 md:py-24 bg-gray-900 relative overflow-hidden text-white">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-red-600/30 to-orange-500/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-orange-300 font-semibold text-xs sm:text-sm mb-6 backdrop-blur-md">
          <Sparkles className="w-4 h-4 text-orange-400" />
          <span>Start Building With FirstImpression</span>
        </div>

        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight max-w-2xl leading-tight">
          Ready to build your{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-rose-400">
            tailored resume?
          </span>
        </h2>

        <p className="mt-4 text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">
          Use FirstImpression&apos;s AI Job Description Assistant, live Studio editor, and ATS-friendly layouts to prepare your next application cleanly.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 w-full sm:w-auto">
          <Link
            to={routes.RESUME}
            className="w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)] hover:opacity-95 text-white rounded-full font-bold text-sm sm:text-base whitespace-nowrap shrink-0 shadow-lg hover:shadow-red-500/30 transition-transform hover:scale-102 flex items-center justify-center gap-2"
          >
            <span>Create Resume Online</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
          <Link
            to={routes.TEMPLATES}
            className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-bold text-sm sm:text-base whitespace-nowrap shrink-0 backdrop-blur-md transition-colors text-center"
          >
            Browse Templates
          </Link>
          <Link
            to={routes.PRICING}
            className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-bold text-sm sm:text-base whitespace-nowrap shrink-0 backdrop-blur-md transition-colors text-center"
          >
            View Pricing
          </Link>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-400 font-medium">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free Basic Plan
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> No credit card required
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Clean PDF export
          </span>
        </div>
      </div>
    </section>
  );
}
