import React from "react";
import { HelpCircle, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { HOME_FAQS } from "../../seo/seoConfig";
import { routes } from "../../routes/routes";

export default function HomeFaqSection() {
  return (
    <section className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-[960px] mx-auto px-6 sm:px-8">
        <div className="text-center mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--theme-red)]">
            <HelpCircle className="w-4 h-4" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Common Questions About FirstImpression
          </h2>
          <p className="text-sm sm:text-base text-gray-600">
            Everything you should know about AI resume tailoring, ATS-friendly templates, and Free Basic Plan limits.
          </p>
        </div>

        <div className="space-y-4">
          {HOME_FAQS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-gray-200 bg-gray-50/70 p-6"
            >
              <h3 className="text-base sm:text-lg font-bold text-gray-900 mb-2">
                {item.q}
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm font-semibold">
          <Link
            to={routes.PRICING}
            className="inline-flex items-center gap-1.5 text-[var(--theme-red)] hover:underline"
          >
            <span>Review Free Basic Plan &amp; AI limits</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to={routes.ABOUT_US}
            className="inline-flex items-center gap-1.5 text-gray-700 hover:text-[var(--theme-red)] hover:underline"
          >
            <span>Learn more about FirstImpression</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
