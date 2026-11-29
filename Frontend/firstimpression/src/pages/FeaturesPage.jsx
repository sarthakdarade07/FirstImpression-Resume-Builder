import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  FeaturesHero,
  AiTailoringSection,
  TemplateStudioSection,
  ProfileSyncSection,
  AtsOptimizationSection,
  FeaturesVideoSection,
  FeaturesCta,
} from "../components/features";

const featuresStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.firstimpression.live/features#webpage",
      url: "https://www.firstimpression.live/features",
      name: "AI Resume Builder Features — JD Tailoring, Live Studio & ATS Optimization | First Impression",
      description:
        "Discover First Impression features: AI Job Description tailoring in under 30 seconds, dynamic ATS-friendly resume templates with live visual preview, 1-click profile sync, and pixel-perfect A4 PDF export.",
      isPartOf: {
        "@id": "https://www.firstimpression.live/#website",
      },
      about: {
        "@id": "https://www.firstimpression.live/#webapp",
      },
      inLanguage: "en-US",
      breadcrumb: {
        "@id": "https://www.firstimpression.live/features#breadcrumb",
      },
      mainEntity: {
        "@id": "https://www.firstimpression.live/features#featurelist",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.firstimpression.live/features#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.firstimpression.live/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Features",
          item: "https://www.firstimpression.live/features",
        },
      ],
    },
    {
      "@type": "ItemList",
      "@id": "https://www.firstimpression.live/features#featurelist",
      name: "First Impression Resume Builder Features",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "AI Job Assistant & Smart JD Keyword Extraction",
          description:
            "Paste any job description to extract key competencies and tailor resume summaries, experience bullets, and skills in under 30 seconds.",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Interactive Template Studio with Live Visual Preview",
          description:
            "Switch between ATS-friendly single-column and sidebar templates on the fly while editing in real time without losing content.",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "One-Click Profile Sync",
          description:
            "Maintain a master career profile once and auto-populate multiple targeted resumes across templates instantly.",
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "ATS Optimization & Clean A4 PDF Export",
          description:
            "Recruiter software compliant formatting for Workday, Taleo, Greenhouse, and Lever with clean print styling and PDF export.",
        },
      ],
    },
  ],
};

export default function FeaturesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Primary SEO & AI Crawler Metadata */}
      <title>
        Features — AI Job Description Resume Tailoring, Live Studio &amp; ATS
        Optimization | First Impression
      </title>
      <meta
        name="title"
        content="Features — AI Job Description Resume Tailoring, Live Studio & ATS Optimization | First Impression"
      />
      <meta
        name="description"
        content="Explore First Impression features: tailor your resume to any job description with AI in under 30 seconds, preview dynamic ATS-friendly templates live, sync your profile in 1 click, and export crisp A4 PDFs for free."
      />
      <meta
        name="keywords"
        content="AI resume tailoring features, job description keyword extractor, ATS resume optimization, live resume template studio, 1-click profile sync resume, free AI resume builder features, Workday Greenhouse ATS resume maker, First Impression features"
      />
      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta
        name="googlebot"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <meta
        name="bingbot"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />
      <link rel="canonical" href="https://www.firstimpression.live/features" />
      <link
        rel="alternate"
        type="text/plain"
        title="LLM / AI Crawler Info"
        href="https://www.firstimpression.live/llms.txt"
      />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.firstimpression.live/features" />
      <meta property="og:site_name" content="First Impression" />
      <meta
        property="og:title"
        content="AI Resume Tailoring, Live Studio & ATS Optimization | First Impression"
      />
      <meta
        property="og:description"
        content="See how First Impression helps job seekers extract JD keywords with AI, switch ATS-ready templates live, sync career profiles, and export clean PDFs."
      />
      <meta
        property="og:image"
        content="https://www.firstimpression.live/Firstimpression_icon_logo.png"
      />
      <meta property="og:locale" content="en_US" />

      {/* Twitter / X */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta
        name="twitter:url"
        content="https://www.firstimpression.live/features"
      />
      <meta
        name="twitter:title"
        content="First Impression Features — AI JD Tailoring & Live Resume Studio"
      />
      <meta
        name="twitter:description"
        content="Tailor your resume to any job description in under 30 seconds, preview ATS templates live, and download clean PDFs for free."
      />
      <meta
        name="twitter:image"
        content="https://www.firstimpression.live/Firstimpression_icon_logo.png"
      />

      {/* Structured Data for Search Engines & AI Crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(featuresStructuredData),
        }}
      />

      <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-theme-red-start/20 selection:text-theme-red">
        <Navbar isSplashFinished={true} />
        <main className="flex-1">
          <FeaturesHero />
          <AiTailoringSection />
          <TemplateStudioSection />
          <ProfileSyncSection />
          <AtsOptimizationSection />
          <FeaturesVideoSection />
          <FeaturesCta />
        </main>
        <Footer />
      </div>
    </>
  );
}
