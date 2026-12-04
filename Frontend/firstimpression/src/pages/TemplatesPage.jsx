import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Columns, FileText, HelpCircle } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Templates from "./Templates";
import Seo from "../components/seo/Seo";
import { routes } from "../routes/routes";

const templateFaqs = [
  {
    q: "What resume template formats are available in FirstImpression?",
    a: "FirstImpression supports both Single-Column (Classic Single-Column) and Two-Column Sidebar (Modern Sidebar) resume layouts, alongside additional active templates loaded in the template gallery.",
  },
  {
    q: "Can I switch resume templates after entering my details?",
    a: "Yes. Inside the online Resume Studio, you can switch templates from the layout dropdown at any time without retyping your experience, education, skills, projects, or certifications.",
  },
  {
    q: "How do these resume templates support ATS readability?",
    a: "Templates keep headings, section order, dates, and skill lists cleanly structured and export as selectable-text A4 PDFs instead of flattened images.",
  },
];

export default function TemplatesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Seo routeKey="/templates" />

      <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-theme-red-start/20 selection:text-theme-red relative overflow-hidden">
        <div className="absolute top-0 right-1/4 -mt-20 w-[460px] h-[460px] bg-red-100 rounded-full blur-3xl opacity-40 pointer-events-none -z-10" />
        <div className="absolute top-40 left-0 -ml-24 w-[360px] h-[360px] bg-orange-100 rounded-full blur-3xl opacity-30 pointer-events-none -z-10" />

        <Navbar isSplashFinished={true} />

        <main className="flex-1 bg-gradient-to-b from-red-50/35 via-white to-gray-50/60">
          {/* Semantic Page Header */}
          <header className="border-b border-gray-100">
            <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 pt-10 pb-8 sm:pt-12 sm:pb-10 space-y-4">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight max-w-3xl">
                Professional Resume Templates{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)]">
                  for Every Career
                </span>
              </h1>
              <p className="text-base sm:text-lg text-gray-600 max-w-3xl leading-relaxed">
                Explore clean, structured resume layouts designed for readability across automated screeners and human hiring managers. Preview any design live, customize every section online, or{" "}
                <Link to={routes.RESUME} className="text-[var(--theme-red)] font-semibold hover:underline">
                  create your professional resume online
                </Link>{" "}
                directly in the Studio.
              </p>
            </div>
          </header>

          {/* Templates Gallery */}
          <section
            aria-label="Available Resume Templates"
            className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 py-10 sm:py-12"
          >
            <Templates />
          </section>

          {/* Formats & Career Stages Guidance */}
          <section className="border-t border-gray-100 bg-white py-16">
            <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 space-y-12">
              <div className="max-w-3xl space-y-3">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                  Single-Column vs. Two-Column Resume Formats
                </h2>
                <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                  Choosing the right layout depends on how much career detail you present and the conventions of your target industry. FirstImpression focuses on structured templates that keep contact information, work history, education, and skills cleanly organized.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="rounded-2xl border border-gray-200 p-7 bg-gray-50/70 space-y-3">
                  <div className="flex items-center gap-2.5 text-gray-900 font-bold text-lg">
                    <FileText className="w-5 h-5 text-[var(--theme-red)]" />
                    <h3>Classic Single-Column Format</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    A traditional top-to-bottom reading flow ideal for engineering, finance, research, and enterprise applications where hiring teams and Applicant Tracking Systems expect clear linear section ordering.
                  </p>
                </div>

                <div className="rounded-2xl border border-gray-200 p-7 bg-gray-50/70 space-y-3">
                  <div className="flex items-center gap-2.5 text-gray-900 font-bold text-lg">
                    <Columns className="w-5 h-5 text-[var(--theme-red)]" />
                    <h3>Modern Sidebar (Two-Column) Format</h3>
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Places compact sections—such as technical skills, languages, and certifications—in a structured sidebar while dedicating the wider column to work experience, impact bullets, and projects.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-4">
                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-gray-900">
                    How to Choose a Template by Career Stage
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Students, recent graduates, and career switchers benefit from layouts that surface projects, education scores, and grouped technical skills clearly near the top. Mid-career and senior applicants typically prioritize chronological work experience first.
                  </p>
                </div>

                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-gray-900">
                    ATS-Friendly Formatting Principles
                  </h2>
                  <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Use standard section headings like Summary, Experience, Education, Skills, and Projects.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Avoid embedding important text inside decorative images or icons.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>Export selectable-text PDF documents rather than scanned files.</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h2 className="text-xl font-bold text-gray-900">
                    How to Customize Any Template
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    Select any template above to preview it with sample details, or customize it in the{" "}
                    <Link to={routes.RESUME} className="text-[var(--theme-red)] font-semibold hover:underline">
                      online resume builder
                    </Link>
                    . You can also{" "}
                    <Link to={routes.FEATURES} className="text-[var(--theme-red)] font-semibold hover:underline">
                      analyze your job description
                    </Link>{" "}
                    to align keywords before exporting your PDF.
                  </p>
                  <div className="pt-1 flex flex-wrap gap-4 text-xs font-bold">
                    <Link to={routes.HOME} className="inline-flex items-center gap-1 text-gray-800 hover:text-[var(--theme-red)]">
                      <span>AI resume builder home</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link to={routes.PRICING} className="inline-flex items-center gap-1 text-gray-800 hover:text-[var(--theme-red)]">
                      <span>View Free Basic Plan</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Templates FAQs */}
          <section className="border-t border-gray-100 bg-gray-50 py-14">
            <div className="max-w-[900px] mx-auto px-6 sm:px-8">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--theme-red)] mb-2">
                <HelpCircle className="w-4 h-4" />
                <span>Template FAQs</span>
              </div>
              <h2 className="text-2xl font-extrabold text-gray-900 mb-6">
                Frequently Asked Questions About Resume Templates
              </h2>
              <div className="space-y-4">
                {templateFaqs.map((faq, idx) => (
                  <div key={idx} className="bg-white rounded-2xl border border-gray-200 p-5">
                    <h3 className="font-bold text-gray-900 text-base mb-1.5">{faq.q}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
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
