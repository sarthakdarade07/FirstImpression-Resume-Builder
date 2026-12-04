import React from "react";
import { FileText, Sparkles, Sliders, Download } from "lucide-react";

export default function AboutStatsSection() {
  const pillars = [
    {
      icon: Sliders,
      title: "Master Profile Foundation",
      desc: "Maintain experience, education, skills, projects, and certifications in one place and reuse them when starting new resumes.",
    },
    {
      icon: Sparkles,
      title: "Grounded AI Assistance",
      desc: "AI tailoring and query tools align existing resume sections to target job descriptions without fabricating unverified achievements.",
    },
    {
      icon: FileText,
      title: "Separate Role Versions",
      desc: "Customize separate resumes for different job applications while leaving your master career record untouched.",
    },
    {
      icon: Download,
      title: "Direct PDF Export",
      desc: "Preview formatting changes live on an A4 layout and export crisp, selectable-text PDF documents when ready.",
    },
  ];

  return (
    <section className="py-20 md:py-24 bg-white relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="bg-gradient-to-br from-gray-900 via-gray-900 to-slate-900 rounded-3xl p-8 sm:p-14 text-white shadow-2xl border border-gray-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/20 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/20 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 text-center max-w-2xl mx-auto mb-12">
            <span className="text-orange-400 font-mono text-xs font-bold uppercase tracking-wider">
              How We Design FirstImpression
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2">
              Built around practical resume workflows
            </h2>
          </div>

          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((item, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs flex flex-col space-y-3"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-500 to-rose-600 text-white flex items-center justify-center shadow-sm">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
