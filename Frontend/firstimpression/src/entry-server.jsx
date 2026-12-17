import React from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter, Route, Routes } from "react-router-dom";
import { Provider } from "react-redux";
import { MotionConfig } from "framer-motion";
import { createAppStore } from "./store/store";
import { routes } from "./routes/routes";
import HomePage from "./pages/HomePage";
import TemplatesPage from "./pages/TemplatesPage";
import FeaturesPage from "./pages/FeaturesPage";
import PricingPage from "./pages/PricingPage";
import AboutUsPage from "./pages/AboutUsPage";
import ResumeStudioPage from "./pages/ResumeStudioPage";
import Page404 from "./pages/Page404";

export function renderRoute(url) {
  const store = createAppStore();

  return renderToString(
    <Provider store={store}>
      <MotionConfig reducedMotion="always">
        <StaticRouter location={url}>
          <Routes>
            <Route path={routes.HOME} element={<HomePage />} />
            <Route path={routes.TEMPLATES} element={<TemplatesPage />} />
            <Route path={routes.FEATURES} element={<FeaturesPage />} />
            <Route path={routes.PRICING} element={<PricingPage />} />
            <Route path={routes.ABOUT_US} element={<AboutUsPage />} />
            <Route path={routes.RESUME} element={<ResumeStudioPage />} />
            <Route path="*" element={<Page404 />} />
          </Routes>
        </StaticRouter>
      </MotionConfig>
    </Provider>
  );
}
