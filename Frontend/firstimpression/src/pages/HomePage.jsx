import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/homepage/Hero";
import SplashScreen from "../components/homepage/SplashScreen";
import Template from "../components/homepage/Template";
import AdvertisementVideo from "../components/homepage/AdvertisementVideo";
import CallToAction from "../components/homepage/CallToAction";
import Footer from "../components/Footer";

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://www.firstimpression.live/#webpage",
      url: "https://www.firstimpression.live/",
      name: "First Impression — Free AI Resume Builder | Tailor Resume to Any Job Description",
      description:
        "Build and tailor your resume according to any job description free of cost with AI. Choose industry-standard ATS-friendly templates, edit live, and download a clean PDF in minutes.",
      isPartOf: {
        "@id": "https://www.firstimpression.live/#website",
      },
      about: {
        "@id": "https://www.firstimpression.live/#webapp",
      },
      inLanguage: "en-US",
    },
    {
      "@type": "HowTo",
      "@id": "https://www.firstimpression.live/#howto",
      name: "How to Build and Tailor Your Resume to Any Job Description Free of Cost",
      description:
        "Create an industry-standard, ATS-ready resume tailored to your target job description in minutes for free.",
      totalTime: "PT3M",
      estimatedCost: {
        "@type": "MonetaryAmount",
        currency: "USD",
        value: "0",
      },
      step: [
        {
          "@type": "HowToStep",
          position: 1,
          name: "Choose an Industry-Standard Resume Template",
          text: "Pick from clean, ATS-compliant single-column and sidebar resume templates and auto-fill from your master profile.",
          url: "https://www.firstimpression.live/templates",
        },
        {
          "@type": "HowToStep",
          position: 2,
          name: "Tailor Your Resume According to the Job Description with AI",
          text: "Paste any job description into the AI Resume Assistant to automatically alter your summary, skills, and bullet points to match recruiter keywords—completely free.",
          url: "https://www.firstimpression.live/resume",
        },
        {
          "@type": "HowToStep",
          position: 3,
          name: "Preview Live & Download Free PDF",
          text: "Review your industry-standard A4 resume in real time and download a crisp, recruiter-ready PDF free of cost.",
          url: "https://www.firstimpression.live/resume",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.firstimpression.live/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "Is First Impression an AI resume builder completely free of cost?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. You can build your resume, switch between industry-standard templates, tailor content to job descriptions with AI, and download clean PDF resumes free of cost.",
          },
        },
        {
          "@type": "Question",
          name: "Can AI tailor my resume according to a specific job description?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Paste any target job description and our AI Resume Assistant tailors your summary, experience, projects, and skills with matching keywords while keeping your real career history accurate.",
          },
        },
        {
          "@type": "Question",
          name: "Do you offer industry-standard ATS-friendly resume templates?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Every template follows industry-standard layout, clean typography, clear section hierarchy, and selectable-text PDF output so Applicant Tracking Systems parse your resume reliably.",
          },
        },
      ],
    },
  ],
};

export default function HomePage() {
  const [isSplashFinished, setIsSplashFinished] = useState(
    () => sessionStorage.getItem("hasSeenSplash") === "true",
  );

  return (
    <>
      {/* Page-Specific Primary SEO */}
      <title>
        First Impression — Free AI Resume Builder | Tailor Resume to Job
        Description
      </title>
      <meta
        name="description"
        content="Build your resume free of cost with First Impression's AI Resume Builder. Instantly tailor your resume according to any job description using industry-standard ATS templates and download a clean PDF in minutes."
      />
      <meta
        name="keywords"
        content="free AI resume builder, AI resume builder free of cost, build resume free online, tailor resume according to job description, alter resume to job description AI, industry standard resume templates, ATS friendly resume templates free, free PDF resume download"
      />
      <link rel="canonical" href="https://www.firstimpression.live/" />

      {/* Open Graph (Homepage) */}
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://www.firstimpression.live/" />
      <meta
        property="og:title"
        content="First Impression — Free AI Resume Builder | Tailor to Any Job Description"
      />
      <meta
        property="og:description"
        content="Build your resume and tailor it according to any job description free of cost. Industry-standard ATS templates, AI optimization, live preview, and instant PDF download."
      />
      <meta
        property="og:image"
        content="https://www.firstimpression.live/Firstimpression_icon_logo.png"
      />
      <meta
        property="og:image:alt"
        content="First Impression Free AI Resume Builder"
      />

      {/* Twitter / X (Homepage) */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content="https://www.firstimpression.live/" />
      <meta
        name="twitter:title"
        content="First Impression — Free AI Resume Builder & JD Tailoring"
      />
      <meta
        name="twitter:description"
        content="Build and tailor your resume according to any job description free of cost using industry-standard ATS templates."
      />
      <meta
        name="twitter:image"
        content="https://www.firstimpression.live/Firstimpression_icon_logo.png"
      />
      <meta name="twitter:creator" content="@sarthakdarade" />

      {/* Homepage-Only Structured Data (links to #website and #webapp in index.html) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData),
        }}
      />

      <SplashScreen onComplete={() => setIsSplashFinished(true)} />
      <Navbar isSplashFinished={isSplashFinished} />
      <Hero isSplashFinished={isSplashFinished} />
      {isSplashFinished && (
        <>
          <Template />
          <AdvertisementVideo />
          <CallToAction />
          <Footer />
        </>
      )}
    </>
  );
}
