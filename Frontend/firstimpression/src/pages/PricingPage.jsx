import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import {
  CheckCircle2,
  Clock,
  FileText,
  Sparkles,
  ArrowRight,
  HelpCircle,
  Info,
} from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Seo from "../components/seo/Seo";
import { routes } from "../routes/routes";

const freeIncludedFeatures = [
  "Master career profile storage (experience, education, skills, projects, certifications, languages)",
  "ATS-friendly single-column and two-column sidebar resume templates",
  "Live interactive resume studio with real-time layout preview",
  "Save and maintain separate tailored resume versions for different job applications",
  "Job description upload (PDF, DOCX, DOC, TXT) or text analysis with keyword extraction",
  "Skill-gap analysis highlighting unmatched competencies against target job descriptions",
  "Clean PDF export generated directly from your customized resume layout",
];

const usageLimits = [
  {
    feature: "Manual resume creation, editing & PDF export",
    plan: "Free Basic Plan",
    limit: "Included without paywall on your account",
  },
  {
    feature: "AI Job Description Resume Tailoring",
    plan: "Free Basic Plan",
    limit: "Up to 2 tailoring runs per 24 hours",
  },
  {
    feature: "AI Resume Update / Improvement Queries",
    plan: "Free Basic Plan",
    limit: "Up to 5 AI update queries per 24 hours",
  },
  {
    feature: "Paid subscriptions / upgrade billing",
    plan: "Not enabled yet",
    limit: "Account upgrade & billing pages are currently under development",
  },
];

const pricingFaqs = [
  {
    q: "Is FirstImpression free to use?",
    a: "Yes. Every registered account starts on the Free Basic Plan, which includes creating resumes, organizing a master profile, choosing ATS-friendly templates, saving multiple separate resume versions, analyzing job descriptions, and exporting resumes as PDF.",
  },
  {
    q: "Why are there 24-hour limits on AI tailoring and AI update queries?",
    a: "To keep AI tools fast and available for all job seekers on the Free Basic Plan, each account can run up to 2 full AI job description tailorings and 5 AI section-update queries within a rolling 24-hour window.",
  },
  {
    q: "What happens if I reach my 24-hour AI limit?",
    a: "You can still access all saved resumes, create new resumes from templates, edit every section manually inside the studio editor, switch layouts, and export PDFs without waiting. AI quotas reset automatically after 24 hours.",
  },
  {
    q: "Are there any paid plans or hidden charges?",
    a: "No paid tiers or checkout subscriptions are active right now. FirstImpression does not charge for resume building or PDF downloads on the Basic plan.",
  },
];

export default function PricingPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Seo routeKey="/pricing" />

      <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-theme-red-start/20 selection:text-theme-red">
        <Navbar isSplashFinished={true} />

        <main className="flex-1">
          {/* Header */}
          <section className="pt-28 pb-16 md:pt-36 md:pb-20 bg-gradient-to-b from-red-50/40 via-white to-gray-50 border-b border-gray-100">
            <div className="max-w-[1120px] mx-auto px-6 sm:px-8 lg:px-12 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-50 border border-red-200/70 text-[var(--theme-red-hover)] font-semibold text-xs sm:text-sm mb-6">
                <Sparkles className="w-4 h-4 text-[var(--theme-red)]" />
                <span>Free Basic Plan &amp; Clear AI Quotas</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gray-900 leading-[1.15]">
                Simple and Transparent Resume Builder Pricing
              </h1>

              <p className="mt-5 text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
                Start building ATS-friendly resumes on FirstImpression with zero upfront cost. Review every included tool and our exact 24-hour AI usage limits before you begin.
              </p>

              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  to={routes.RESUME}
                  className="px-7 py-3.5 bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)] text-white rounded-full font-bold text-sm sm:text-base shadow-md hover:opacity-95 transition flex items-center gap-2"
                >
                  <span>Create your resume online</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to={routes.FEATURES}
                  className="px-7 py-3.5 bg-white text-gray-800 border border-gray-200 rounded-full font-bold text-sm sm:text-base hover:bg-gray-50 transition"
                >
                  Explore AI resume features
                </Link>
              </div>
            </div>
          </section>

          {/* Plan Card */}
          <section className="py-16 md:py-20 bg-white">
            <div className="max-w-[1120px] mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
              {/* Free Basic Plan */}
              <div className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[var(--theme-red)]">
                      Current Plan
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                      Basic Plan
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl sm:text-4xl font-extrabold text-gray-900">
                      $0
                    </span>
                    <p className="text-xs text-gray-500">Free account access</p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                  Designed for job seekers who want a clean online resume builder with integrated job description analysis, keyword extraction, and ATS-friendly PDF exports.
                </p>

                <ul className="space-y-3 pt-2 border-t border-gray-100">
                  {freeIncludedFeatures.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm text-gray-700"
                    >
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4">
                  <Link
                    to={routes.SIGNUP}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-bold text-sm transition"
                  >
                    <span>Get Started on the Free Basic Plan</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Usage Limits & Paid Status */}
              <div className="space-y-6">
                <div className="rounded-3xl border border-gray-200 bg-gray-50 p-8 space-y-5">
                  <div className="flex items-center gap-2.5 text-gray-900">
                    <Clock className="w-5 h-5 text-[var(--theme-red)]" />
                    <h2 className="text-xl font-bold">
                      Verified Usage Limits &amp; Allowances
                    </h2>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Instead of vague promises, here are the actual rate limits currently enforced on every Free Basic account so you know exactly what is available:
                  </p>

                  <div className="space-y-3">
                    {usageLimits.map((row, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl bg-white border border-gray-200/80 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                      >
                        <div>
                          <div className="text-sm font-bold text-gray-900">
                            {row.feature}
                          </div>
                          <div className="text-xs text-gray-500">{row.plan}</div>
                        </div>
                        <span className="text-xs font-semibold text-gray-800 bg-gray-100 px-3 py-1.5 rounded-lg self-start sm:self-center">
                          {row.limit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5 flex items-start gap-3 text-sm text-amber-900">
                  <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    Paid subscription tiers are not currently offered. Account billing and upgrade management tabs remain under development, and all existing tools run on the Free Basic Plan subject to the 24-hour AI limits above.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Feature Comparison Summary + Internal Links */}
          <section className="py-16 bg-gray-50 border-y border-gray-100">
            <div className="max-w-[1120px] mx-auto px-6 sm:px-8 lg:px-12">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 text-center mb-8">
                What You Can Do Today on FirstImpression
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-3">
                  <FileText className="w-6 h-6 text-[var(--theme-red)]" />
                  <h3 className="text-lg font-bold text-gray-900">
                    ATS-Friendly Layouts
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Browse structured single-column and two-column templates built for clear readability and clean PDF generation.
                  </p>
                  <Link
                    to={routes.TEMPLATES}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--theme-red)] hover:underline"
                  >
                    <span>Explore ATS-friendly resume templates</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-3">
                  <Sparkles className="w-6 h-6 text-[var(--theme-red)]" />
                  <h3 className="text-lg font-bold text-gray-900">
                    AI JD &amp; Skill-Gap Tools
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Analyze target job descriptions, extract keywords, inspect unmatched skills, and preview tailored edits safely before saving.
                  </p>
                  <Link
                    to={routes.FEATURES}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--theme-red)] hover:underline"
                  >
                    <span>See all AI resume features</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="bg-white rounded-2xl border border-gray-200 p-6 space-y-3">
                  <CheckCircle2 className="w-6 h-6 text-[var(--theme-red)]" />
                  <h3 className="text-lg font-bold text-gray-900">
                    Online Studio Overview
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Try the interactive studio preview, customize your career details, or return to the FirstImpression AI resume builder overview.
                  </p>
                  <Link
                    to={routes.HOME}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--theme-red)] hover:underline"
                  >
                    <span>Visit AI resume builder homepage</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* FAQs */}
          <section className="py-16 md:py-20 bg-white">
            <div className="max-w-[900px] mx-auto px-6 sm:px-8">
              <div className="flex items-center justify-center gap-2 text-[var(--theme-red)] font-bold text-xs uppercase tracking-wider mb-3">
                <HelpCircle className="w-4 h-4" />
                <span>Pricing FAQs</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 text-center mb-10">
                Frequently Asked Pricing Questions
              </h2>

              <div className="space-y-4">
                {pricingFaqs.map((item, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl border border-gray-200 p-6 bg-gray-50/50"
                  >
                    <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                      {item.q}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
