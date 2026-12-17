import React from "react";
import { motion } from "framer-motion";
import { Sparkles, Bot, CheckCircle2, Zap, ArrowRight, Target, BrainCircuit, FileSearch, MessageSquare } from "lucide-react";
import { Link } from "react-router-dom";
import { routes } from "../../routes/routes";
import { ssrInitial } from "../../utils/ssrMotion";

export default function AiTailoringSection() {
  const benefits = [
    {
      icon: FileSearch,
      title: "Job Description Analysis & Keyword Extraction",
      desc: "What it does & how it works: Paste job text or upload a PDF, DOCX, DOC, or TXT file in the Resume Assistant. FirstImpression extracts role title, tools, technical skills, qualifications, and exact recruiter keywords into structured insights.",
    },
    {
      icon: Target,
      title: "Skill-Gap Analysis (JD vs. Resume)",
      desc: "Why it is useful: Before applying, see specific gaps identified between the job posting and your current draft, plus unmatched skills needed for the role so you can highlight verified experience honestly.",
    },
    {
      icon: BrainCircuit,
      title: "AI Resume Tailoring & Targeted Improvement",
      desc: "How to access it: Open any saved resume inside the Studio, analyze a job description, and run AI Tailoring or natural-language update queries (up to 2 tailorings and 5 AI queries every 24 hours). Review every change in live preview before saving.",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-white relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          <motion.div
            initial={ssrInitial({ opacity: 0, x: -30 })}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200 text-orange-600 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Job Description Assistant</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              Job Description Analysis, Keyword Extraction &amp;{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-rose-600">
                AI Resume Tailoring
              </span>
            </h2>

            <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
              Instead of sending one unchanged document to every opening, FirstImpression compares your master career details and current resume against the target job description so your most relevant skills and projects stand out clearly.
            </p>

            <div className="space-y-4 pt-2">
              {benefits.map((b, i) => (
                <div
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-2xl bg-gray-50/80 border border-gray-100 hover:border-gray-200 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 shadow-xs flex items-center justify-center shrink-0 text-[var(--theme-red)]">
                    <b.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm sm:text-base mb-1">
                      {b.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {b.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                to={routes.RESUME}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gray-900 hover:bg-gray-800 text-white rounded-full text-xs sm:text-sm font-bold shadow-md transition-transform hover:scale-102"
              >
                <span>Analyze your job description in Studio</span>
                <ArrowRight className="w-4 h-4 text-orange-400" />
              </Link>
              <Link
                to={routes.PRICING}
                className="text-xs sm:text-sm font-semibold text-[var(--theme-red)] hover:underline"
              >
                Review daily AI limits on the Free Basic Plan
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Illustrative Workflow Preview Card */}
          <motion.div
            initial={ssrInitial({ opacity: 0, x: 30 })}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/2"
          >
            <div className="relative rounded-3xl bg-gradient-to-br from-gray-900 via-gray-900 to-slate-900 p-6 sm:p-8 text-white shadow-2xl border border-gray-800 overflow-hidden">
              <div className="absolute -top-16 -right-16 w-60 h-60 bg-gradient-to-br from-orange-500/20 to-red-500/20 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-rose-600 flex items-center justify-center shadow-md">
                    <Bot className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
                      Example JD Analysis Output
                    </div>
                    <div className="text-sm sm:text-base font-bold text-white">
                      Full Stack Software Engineer
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                  <Zap className="w-3.5 h-3.5 fill-current" />
                  <span>Preview Before Saving</span>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-xs font-semibold text-gray-400 mb-2">
                    Extracted Job Description Keywords &amp; Skills
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["TypeScript", "REST APIs", "SQL", "Cloud Services", "CI/CD", "Automated Testing"].map((tag, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-1 rounded-lg bg-gray-800 border border-gray-700 text-gray-200 text-xs font-medium flex items-center gap-1"
                      >
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-400/25 space-y-1.5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 block">
                    Skill-Gap Insight Example
                  </span>
                  <p className="text-xs text-gray-200 leading-relaxed">
                    Highlights qualifications mentioned in the job posting that are missing from the draft so you can decide what to include or strengthen.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-gray-800/60 border border-gray-700/70 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-orange-400 flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5" /> Targeted Query Example
                    </span>
                    <span className="text-emerald-400 font-semibold text-[11px]">
                      Section-Only Edit
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                    &ldquo;Align my professional summary and project bullet points with the extracted API and cloud deployment requirements without altering my dates or education.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
