import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Heart, MailIcon, PhoneCallIcon } from 'lucide-react';
import { routes } from '../routes/routes';
import { constants } from '../constants/constants';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="relative bg-black/95 backdrop-blur-2xl border-t border-white/10 text-white overflow-hidden pt-20 pb-10">
      {/* Glassy glowing effects */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--theme-red)] rounded-full blur-[120px] opacity-20 pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-pink-600 rounded-full blur-[120px] opacity-10 pointer-events-none"></div>

      <div className="max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          {/* Brand & Description */}
          <div className="lg:col-span-1 space-y-6">
            <Link
              to={routes.HOME}
              className="inline-flex items-center gap-2 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              <Sparkles className="w-6 h-6 text-[var(--theme-red)]" />
              <span>FirstImpression</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed">
              Elevate your career with ATS-friendly resumes on FirstImpression. Build,
              tailor to job descriptions, and showcase your potential to land your dream job.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <a
                href={`mailto:${constants.EMAIL}`}
                aria-label="Email FirstImpression Support"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-colors border border-white/5">
                <MailIcon size={20} />
              </a>
              <a
                href={`tel:${constants.CONTACT_NUMBER}`}
                aria-label="Call FirstImpression Support"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-colors border border-white/5">
                <PhoneCallIcon size={20} />
              </a>
              <a
                href={constants.LINKEDIN}
                aria-label="FirstImpression Founder LinkedIn"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-colors border border-white/5">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24">
                  <path d="M4.98 3.5c0 1.381-1.11 2.5-2.48 2.5s-2.48-1.119-2.48-2.5c0-1.38 1.11-2.5 2.48-2.5s2.48 1.12 2.48 2.5zm.02 4.5h-5v16h5v-16zm7.982 0h-4.968v16h4.969v-8.399c0-4.67 6.029-5.052 6.029 0v8.399h4.988v-10.131c0-7.88-8.922-7.593-11.018-3.714v-2.155z" />
                </svg>
              </a>

              <a
                href={constants.INSTAGRAM}
                aria-label="FirstImpression Founder Instagram"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-colors border border-white/5">
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6">Product</h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to={routes.HOME}
                  className="text-gray-400 hover:text-[var(--theme-red)] transition-colors text-sm">
                  FirstImpression Home
                </Link>
              </li>
              <li>
                <Link
                  to={routes.RESUME}
                  className="text-gray-400 hover:text-[var(--theme-red)] transition-colors text-sm">
                  Online Resume Studio
                </Link>
              </li>
              <li>
                <Link
                  to={routes.TEMPLATES}
                  className="text-gray-400 hover:text-[var(--theme-red)] transition-colors text-sm">
                  ATS Resume Templates
                </Link>
              </li>
              <li>
                <Link
                  to={routes.FEATURES}
                  className="text-gray-400 hover:text-[var(--theme-red)] transition-colors text-sm">
                  AI Resume Features
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-white font-semibold mb-6">Resources</h3>
            <ul className="space-y-4">
              <li>
                <Link
                  to={routes.ABOUT_US}
                  className="text-gray-400 hover:text-[var(--theme-red)] transition-colors text-sm">
                  About FirstImpression
                </Link>
              </li>
              <li>
                <Link
                  to={routes.FEATURES}
                  className="text-gray-400 hover:text-[var(--theme-red)] transition-colors text-sm">
                  JD Keyword Optimization
                </Link>
              </li>
              <li>
                <Link
                  to={routes.TEMPLATES}
                  className="text-gray-400 hover:text-[var(--theme-red)] transition-colors text-sm">
                  Resume Layouts
                </Link>
              </li>
              <li>
                <Link
                  to={routes.SIGNUP}
                  className="text-gray-400 hover:text-[var(--theme-red)] transition-colors text-sm">
                  Create Free Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-white font-semibold mb-6">Stay Updated</h3>
            <p className="text-gray-400 text-sm mb-4">
              Get the latest career advice and resume tips delivered to your
              inbox.
            </p>
            <form className="relative flex items-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-4 pr-12 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[var(--theme-red)] focus:ring-1 focus:ring-[var(--theme-red)] transition-all"
              />
              <button
                type="button"
                className="absolute right-1 w-10 h-10 bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)] rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-red-500/30 transition-all transform hover:scale-105">
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-gray-100 gap-4">
          <p className="text-gray-400 text-sm flex items-center gap-1">
            © {currentYear} FirstImpression. Made with{" "}
            <Heart className="w-4 h-4 text-red-500 mx-1" /> by Sarthak Darade.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to={routes.ABOUT_US}
              className="text-gray-400 hover:text-gray-100 text-sm transition-colors">
              About FirstImpression
            </Link>
            <Link
              to={routes.FEATURES}
              className="text-gray-400 hover:text-gray-100 text-sm transition-colors">
              Features
            </Link>
            <a
              href={`mailto:${constants.EMAIL}`}
              className="text-gray-400 hover:text-gray-100 text-sm transition-colors">
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
