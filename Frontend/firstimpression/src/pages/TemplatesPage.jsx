import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Templates from "./Templates";
import Seo from "../components/seo/Seo";

export default function TemplatesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Seo routeKey="/templates" />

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
