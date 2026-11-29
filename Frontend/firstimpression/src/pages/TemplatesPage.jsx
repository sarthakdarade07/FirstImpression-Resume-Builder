import React, { useEffect } from "react";
import { Sparkles } from "lucide-react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Templates from "./Templates";

const templatesStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": "https://www.firstimpression.live/templates#webpage",
      url: "https://www.firstimpression.live/templates",
      name: "Free ATS-Friendly Resume Templates | First Impression",
      description:
        "Browse free, ATS-optimized single-column and sidebar resume templates. Preview live with sample data, customize in the studio, tailor to any job description with AI, and export clean A4 PDFs.",
      isPartOf: {
        "@id": "https://www.firstimpression.live/#website",
      },
      about: {
        "@id": "https://www.firstimpression.live/#webapp",
      },
      inLanguage: "en-US",
      breadcrumb: {
        "@id": "https://www.firstimpression.live/templates#breadcrumb",
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.firstimpression.live/templates#breadcrumb",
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
          name: "Resume Templates",
          item: "https://www.firstimpression.live/templates",
        },
      ],
    },
  ],
};

export default function TemplatesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* Primary SEO & AI Crawler Metadata */}
      <title>
        Free ATS-Friendly Resume Templates | Modern &amp; Classic Layouts |
        First Impression
      </title>
      <meta
        name="title"
        content="Free ATS-Friendly Resume Templates | Modern & Classic Layouts | First Impression"
      />
      <meta
        name="description"
        content="Explore free, ATS-optimized resume templates on First Impression. Preview professional single-column and sidebar CV layouts live, customize in minutes, AI-tailor to any job description, and export selectable-text A4 PDFs."
      />
      <meta
        name="keywords"
        content="ATS friendly resume templates free, modern resume templates, classic CV layout, single column ATS resume template, professional sidebar resume, free resume maker templates, AI resume templates, First Impression templates"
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
      <link rel="canonical" href="https://www.firstimpression.live/templates" />
      <link
        rel="alternate"
        type="text/plain"
        title="LLM / AI Crawler Info"
        href="https://www.firstimpression.live/llms.txt"
      />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta
        property="og:url"
        content="https://www.firstimpression.live/templates"
      />
      <meta property="og:site_name" content="First Impression" />
      <meta
        property="og:title"
        content="Free ATS-Friendly Resume Templates | First Impression"
      />
      <meta
        property="og:description"
        content="Preview and customize free ATS-compliant resume templates. Built for clean parsing, AI job-description tailoring, and instant A4 PDF export."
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
        content="https://www.firstimpression.live/templates"
      />
      <meta
        name="twitter:title"
        content="Free ATS-Friendly Resume Templates | First Impression"
      />
      <meta
        name="twitter:description"
        content="Preview modern and classic ATS-optimized resume templates live and customize your CV in minutes for free."
      />
      <meta
        name="twitter:image"
        content="https://www.firstimpression.live/Firstimpression_icon_logo.png"
      />

      {/* Structured Data for Search Engines & AI Crawlers */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(templatesStructuredData),
        }}
      />

      <div className="min-h-screen bg-white flex flex-col font-sans selection:bg-theme-red-start/20 selection:text-theme-red relative overflow-hidden">
        {/* Subtle Website Background Glows */}
        <div className="absolute top-0 right-1/4 -mt-20 w-[460px] h-[460px] bg-red-100 rounded-full blur-3xl opacity-40 pointer-events-none -z-10" />
        <div className="absolute top-40 left-0 -ml-24 w-[360px] h-[360px] bg-orange-100 rounded-full blur-3xl opacity-30 pointer-events-none -z-10" />

        <Navbar isSplashFinished={true} />

        <main className="flex-1 bg-gradient-to-b from-red-50/35 via-white to-gray-50/60">
          {/* Semantic Page Heading About Templates */}
          <header className="border-b border-gray-100">
            <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 pt-10 pb-8 sm:pt-12 sm:pb-10">
          

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-gray-900 leading-tight max-w-3xl">
                Resume Templates Built to{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)]">
                  Pass ATS &amp; Impress Recruiters
                </span>
              </h1>

            </div>
          </header>

          {/* Existing Templates Grid & Actions */}
          <section
            aria-label="Available Resume Templates"
            className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 py-10 sm:py-12">
            <Templates />
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}
