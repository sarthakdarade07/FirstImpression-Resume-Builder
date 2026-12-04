import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { routes } from "../routes/routes";
import { useSelector } from "react-redux";
import logo from "../assets/promotional/Firstimpression_icon_logo.webp";

const NAV_LINKS = [
  { label: "Home", to: routes.HOME },
  { label: "Templates", to: routes.TEMPLATES },
  { label: "Features", to: routes.FEATURES },
  { label: "Resume", to: routes.RESUME },
  { label: "Pricing", to: routes.PRICING },
  { label: "About us", to: routes.ABOUT_US },
];

const Navbar = ({ isSplashFinished = true }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const user = useSelector((state) => state.auth.user);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="h-24 w-full shrink-0">
      <motion.nav
        initial={false}
        animate={
          isSplashFinished ? { y: 0, opacity: 1 } : { y: 12, opacity: 0.99 }
        }
        transition={{
          duration: 0.4,
          delay: isSplashFinished ? 0.1 : 0,
          ease: "easeOut",
        }}
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
          isScrolled || mobileMenuOpen
            ? "bg-[var(--bg-surface)]/95 backdrop-blur-md shadow-sm border-b border-[var(--border-subtle)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 h-24 flex items-center justify-between gap-4">
          {/* Left Logo Area */}
          <Link
            to={routes.HOME}
            aria-label="FirstImpression AI Resume Builder Home"
            className="flex items-center gap-2 transition-opacity duration-300 cursor-pointer shrink-0"
          >
            <img
              src={logo}
              alt="FirstImpression"
              width={29}
              height={36}
              decoding="async"
              className="h-8 sm:h-9 w-auto object-contain"
            />
            <div className="flex items-center font-bold tracking-tight text-[var(--text-primary)] text-xl sm:text-2xl">
              <span className="text-[var(--theme-red-start)]">first</span>
              <span className="ml-0.5">impression</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7 font-medium text-[15px] text-[var(--text-secondary)]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="hover:text-[var(--theme-red-hover)] transition-colors whitespace-nowrap"
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Right Auth / CTA Controls */}
          <div className="flex items-center gap-3 shrink-0">
            {!user && (
              <div className="flex items-center gap-4">
                <Link
                  to={routes.SIGNIN}
                  className="hidden sm:block text-[var(--text-secondary)] font-medium hover:text-[var(--theme-red-hover)] transition-colors whitespace-nowrap"
                >
                  Sign in
                </Link>
                <Link
                  to={routes.SIGNUP}
                  className={`h-11 px-5 sm:px-6 rounded-full font-semibold flex items-center justify-center shrink-0 transition-all duration-300 text-sm sm:text-base whitespace-nowrap ${
                    isScrolled
                      ? "bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)] text-[var(--text-inverse)] hover:shadow-md hover:-translate-y-0.5"
                      : "bg-gray-900 text-[var(--text-inverse)] hover:bg-gray-800 hover:-translate-y-0.5"
                  }`}
                >
                  Get Started
                </Link>
              </div>
            )}

            {user && (
              <Link
                to={routes.DASHBOARD}
                className={`h-11 px-5 sm:px-6 rounded-full font-semibold flex items-center justify-center shrink-0 transition-all duration-300 text-sm sm:text-base whitespace-nowrap ${
                  isScrolled
                    ? "bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)] text-[var(--text-inverse)] hover:shadow-md hover:-translate-y-0.5"
                    : "bg-gray-900 text-[var(--text-inverse)] hover:bg-gray-800 hover:-translate-y-0.5"
                }`}
              >
                Craft My Resume
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden p-2 rounded-xl border border-gray-200 bg-white/80 text-gray-700 hover:bg-gray-100 transition-colors"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile / Tablet Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-gray-100 bg-white px-6 py-4 shadow-md">
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-1.5 text-sm font-semibold text-gray-700 hover:text-[var(--theme-red-hover)] transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              {!user && (
                <Link
                  to={routes.SIGNIN}
                  onClick={() => setMobileMenuOpen(false)}
                  className="sm:hidden py-1.5 text-sm font-semibold text-gray-700 hover:text-[var(--theme-red-hover)] transition-colors"
                >
                  Sign in
                </Link>
              )}
            </div>
          </div>
        )}
      </motion.nav>
    </div>
  );
};

export default Navbar;
