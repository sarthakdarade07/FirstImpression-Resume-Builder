import React from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Printer, Layers, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { routes } from "../../routes/routes";
import { ssrInitial } from "../../utils/ssrMotion";

export default function AtsOptimizationSection() {
  const cards = [
    {
      icon: ShieldCheck,
      title: "Structured for ATS Readability",
      desc: "What it does & why it matters: Layouts keep personal details, headings, timelines, and skills clearly separated so Applicant Tracking Systems can extract your career data without jumbled columns.",
      tag: "Clean Hierarchy",
      tagLabel: "Single & Two-Column",
    },
    {
      icon: Printer,
      title: "Resume PDF Export",
      desc: "How it works: Export your live Studio preview as a crisp A4 PDF containing real selectable text rather than flattened images, ready to upload cleanly to job portals.",
      tag: "A4 PDF",
      tagLabel: "Selectable Text Output",
    },
    {
      icon: Layers,
      title: "Separate Tailored Versions",
      desc: "How to access it: Save multiple independent resume documents on your Dashboard. Tailor one version for backend roles and another for product engineering without altering your Master Profile.",
      tag: "Role-Specific",
      tagLabel: "Profile Untouched",
    },
  ];

  return (
    <section className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Formatting &amp; PDF Export</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            Built for clear ATS parsing and{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
              clean PDF delivery
            </span>
          </h2>

          <p className="text-base sm:text-lg text-gray-600">
            Formatting consistency and selectable text matter as much as phrasing. FirstImpression pairs structured layouts with independent tailored resume copies and one-click PDF export.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((c, idx) => (
            <motion.div
              key={idx}
              initial={ssrInitial({ opacity: 0, y: 25 })}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.12 }}
              className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:border-gray-300 transition-all duration-300 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shadow-xs">
                  <c.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">{c.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                  {c.desc}
                </p>
              </div>

              <div className="pt-6 border-t border-gray-100 flex items-baseline justify-between">
                <div>
                  <div className="text-xl sm:text-2xl font-extrabold text-gray-900">
                    {c.tag}
                  </div>
                  <div className="text-xs text-gray-500 font-semibold">
                    {c.tagLabel}
                  </div>
                </div>
                <div className="text-emerald-600 flex items-center gap-1 text-xs font-bold">
                  <CheckCircle2 className="w-4 h-4" /> Included
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            to={routes.RESUME}
            className="inline-flex items-center gap-2 text-sm font-bold text-[var(--theme-red)] hover:underline"
          >
            <span>Open the Online Resume Studio to preview and export PDF</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
