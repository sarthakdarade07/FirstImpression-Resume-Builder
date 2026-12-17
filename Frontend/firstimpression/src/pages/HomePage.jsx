import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/homepage/Hero";
import SplashScreen from "../components/homepage/SplashScreen";
import HomeWorkflowSection from "../components/homepage/HomeWorkflowSection";
import Template from "../components/homepage/Template";
import AdvertisementVideo from "../components/homepage/AdvertisementVideo";
import HomeFaqSection from "../components/homepage/HomeFaqSection";
import CallToAction from "../components/homepage/CallToAction";
import Footer from "../components/Footer";
import Seo from "../components/seo/Seo";

export default function HomePage() {
  const [isSplashFinished, setIsSplashFinished] = useState(() => {
    if (typeof window === "undefined" || typeof sessionStorage === "undefined") {
      return true;
    }
    return sessionStorage.getItem("hasSeenSplash") === "true";
  });

  return (
    <>
      <Seo routeKey="/" />

      <SplashScreen onComplete={() => setIsSplashFinished(true)} />
      <Navbar isSplashFinished={isSplashFinished} />
      <main>
        <Hero isSplashFinished={isSplashFinished} />
        <HomeWorkflowSection />
        <Template />
        <AdvertisementVideo />
        <HomeFaqSection />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}
