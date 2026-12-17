import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CreditCard } from 'lucide-react';
import { Link } from 'react-router-dom';
import { routes } from '../../routes/routes';
import { ssrInitial } from '../../utils/ssrMotion';

const CallToAction = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-red-50 rounded-full blur-3xl opacity-60 translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-50 rounded-full blur-3xl opacity-60 -translate-x-1/2 translate-y-1/2" />

      <div className="max-w-[1024px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <motion.div
          initial={ssrInitial({ opacity: 0, y: 24, scale: 0.99 })}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-black p-10 sm:p-16 text-center shadow-2xl"
        >
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-32 bg-gradient-to-b from-[var(--theme-red)] to-transparent opacity-20 blur-2xl" />

          <div className="relative z-10 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 text-white font-medium text-sm mb-8 border border-white/20 backdrop-blur-md">
              <CreditCard size={16} className="text-yellow-400" />
              <span>Free Basic Plan · No credit card required</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight mb-6 tracking-tight">
              Ready to create your <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500">
                next tailored resume?
              </span>
            </h2>

            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
              Start on the Free Basic Plan today. Choose an ATS-friendly template, analyze job descriptions with AI, save separate versions for each role, and export clean PDFs.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-4 w-full sm:w-auto">
              <Link
                to={routes.RESUME}
                className="group w-full sm:w-auto px-7 py-3.5 bg-gradient-to-r from-[var(--theme-red-start)] to-[var(--theme-red-end)] text-white rounded-full font-semibold text-base whitespace-nowrap shrink-0 hover:shadow-[0_0_20px_rgba(239,68,68,0.4)] transition-all duration-300 transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
              >
                <span>Create Resume Online</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
              <Link
                to={routes.PRICING}
                className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full font-semibold text-base whitespace-nowrap shrink-0 transition-colors text-center"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CallToAction;
