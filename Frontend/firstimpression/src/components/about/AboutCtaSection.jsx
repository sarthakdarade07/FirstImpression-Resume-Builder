import React from "react";
import { ArrowRight, Rocket } from "lucide-react";
import { Link } from "react-router-dom";
import { routes } from "../../routes/routes";

export default function AboutCtaSection() {
  return (
    <section className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-200 text-[var(--theme-red)] font-bold text-xs sm:text-sm mb-6">
          <Rocket className="w-4 h-4 text-[var(--theme-red)]" />
          <span>Start Building With FirstImpression</span>
        </div>

        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-gray-900 max-w-3xl leading-tight">
          Ready to tailor your next resume?
        </h2>

        <p className="mt-5 text-base sm:text-lg text-gray-600 max-w-xl leading-relaxed">
          Explore the online studio, review job-description analysis tools, or inspect our Free Basic Plan limits before creating your resume.
        </p>

        <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
          <Link
            to={routes.RESUME}
            className="px-7 py-3.5 bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)] hover:opacity-95 text-white rounded-full font-bold text-sm sm:text-base whitespace-nowrap shrink-0 shadow-xl hover:shadow-red-500/25 transition-all flex items-center gap-2"
          >
            <span>Create Resume Online</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </Link>
          <Link
            to={routes.FEATURES}
            className="px-7 py-3.5 bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 rounded-full font-bold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors shadow-xs"
          >
            Explore Features
          </Link>
          <Link
            to={routes.HOME}
            className="px-7 py-3.5 bg-white hover:bg-gray-100 text-gray-800 border border-gray-200 rounded-full font-bold text-sm sm:text-base whitespace-nowrap shrink-0 transition-colors shadow-xs"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
