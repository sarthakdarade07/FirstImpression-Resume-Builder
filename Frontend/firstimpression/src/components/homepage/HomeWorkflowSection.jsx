import React from "react";
import { Link } from "react-router-dom";
import {
  FileSearch,
  Sliders,
  Download,
  Target,
  Layers,
  Sparkles,
  ArrowRight,
  GitBranch,
} from "lucide-react";
import { routes } from "../../routes/routes";

const steps = [
  {
    num: "01",
    icon: Sliders,
    title: "Select a Template & Fill Your Details",
    desc: "Start with an ATS-friendly layout or auto-populate from your saved FirstImpression master career profile covering experience, education, skills, projects, and certifications.",
  },
  {
    num: "02",
    icon: FileSearch,
    title: "Analyze the Job Description with AI",
    desc: "Paste job description text or upload a PDF, DOCX, DOC, or TXT file. FirstImpression extracts key requirements, tools, and domain keywords and highlights skill gaps against your draft.",
  },
  {
    num: "03",
    icon: Download,
    title: "Tailor, Preview Live & Export as PDF",
    desc: "Refine bullet points and skills in the Studio without changing untouched sections, keep separate tailored resumes per job application, and download a clean selectable-text PDF.",
  },
];

const capabilities = [
  {
    icon: Sparkles,
    title: "Create Professional ATS-Friendly Resumes",
    desc: "Use clean single-column and two-column layouts structured for clear section reading order and clean PDF output.",
    link: routes.TEMPLATES,
    linkLabel: "Explore ATS-friendly resume templates",
  },
  {
    icon: FileSearch,
    title: "AI-Powered Job Description Analysis",
    desc: "Turn long job descriptions into structured lists of required qualifications, technical skills, and recruiter keywords.",
    link: routes.FEATURES,
    linkLabel: "See how job description analysis works",
  },
  {
    icon: Target,
    title: "Identify Missing Skills & Keyword Gaps",
    desc: "Review gaps between a target job posting and your current resume draft so you can strengthen relevant experience accurately.",
    link: routes.FEATURES,
    linkLabel: "Improve your resume using AI",
  },
  {
    icon: GitBranch,
    title: "Separate Tailored Resumes Per Application",
    desc: "Maintain one master profile and save independent tailored resume versions for individual job opportunities.",
    link: routes.RESUME,
    linkLabel: "Create your professional resume online",
  },
];

export default function HomeWorkflowSection() {
  return (
    <>
      {/* How FirstImpression Works & 3-Step Guide */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/70 text-[var(--theme-red)] text-xs font-bold uppercase tracking-wider">
              <Layers className="w-3.5 h-3.5" />
              <span>How FirstImpression Works</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              How to Create an ATS-Friendly Resume in Three Simple Steps
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              From your first draft to tailored job applications, build and refine your resume online with structured templates and AI job-description assistance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step) => (
              <div
                key={step.num}
                className="rounded-3xl border border-gray-200 bg-gray-50/70 p-8 flex flex-col space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-gray-200 flex items-center justify-center text-[var(--theme-red)] shadow-xs">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-mono font-bold text-gray-400">
                    STEP {step.num}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core AI Resume Builder Capabilities */}
      <section className="py-20 bg-gray-50 border-t border-gray-100">
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              AI Resume Creation, Job Analysis &amp; Customization Tools
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              FirstImpression connects your career details with target job descriptions so each application highlights relevant qualifications clearly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {capabilities.map((cap, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl border border-gray-200 p-8 shadow-sm flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="w-11 h-11 rounded-2xl bg-red-50 border border-red-100 flex items-center justify-center text-[var(--theme-red)]">
                    <cap.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{cap.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
                <div className="pt-2">
                  <Link
                    to={cap.link}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--theme-red)] hover:underline"
                  >
                    <span>{cap.linkLabel}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
