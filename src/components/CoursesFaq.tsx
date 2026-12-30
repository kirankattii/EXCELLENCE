"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";
import { AnimatedArrow } from "@/components/ui/AnimatedArrow";

export interface FaqItem {
  question: string;
  answer: string;
}

export default function CoursesFaq({ faqs }: { faqs: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-10 sm:py-14 bg-[#FAF9FD] border-b border-slate-200/80">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 space-y-6 sm:space-y-8">
        {/* Section Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-xs font-black text-[#022653] shadow-xs">
            <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>COURSE ADMISSIONS FAQ</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
            Frequently Asked Questions{" "}
            <span className="text-[#022653]">About Our Goa Courses</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-600 max-w-4xl mx-auto font-normal">
            Clear answers on CTH-UK accreditation, eligibility, practical
            training, and international placements.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={faq.question}
                className={`rounded-2xl sm:rounded-3xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "bg-white border-[#022653]/35 shadow-[0_12px_32px_rgba(2,38,83,0.08)]"
                    : "bg-white border-slate-200/90 hover:border-slate-300 shadow-xs"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#022653] focus-visible:outline-offset-[-2px]"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                    <span
                      className={`w-8 h-8 rounded-xl text-xs font-black flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? "bg-[#00153D] text-white"
                          : "bg-[#EEF2F9] text-[#022653]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-base sm:text-lg font-black text-slate-950 leading-snug">
                      {faq.question}
                    </span>
                  </div>

                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? "gold-metallic text-[#00153D] rotate-180"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" aria-hidden="true" />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 sm:pb-6 pl-[66px] sm:pl-[72px] pr-6 sm:pr-10">
                        <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal border-t border-slate-100 pt-4">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Bottom Action Bar */}
        <div className="rounded-3xl bg-[#00153D] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-5 shadow-lg">
          <div className="text-center sm:text-left space-y-1">
            <h3 className="text-lg sm:text-xl font-black tracking-tight">
              Still have questions about admissions?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Speak with our Goa admissions team or explore our CTH-UK career
              guides.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
            <Link
              href="/enroll"
              className="group inline-flex items-center gap-2 bg-gradient-to-r from-[#F5D266] via-[#E5B73B] to-[#C9961A] hover:from-[#F8DC7C] hover:to-[#DAB040] text-[#00153D] font-black text-xs sm:text-sm px-5 py-3 rounded-full transition-colors"
            >
              <span>Apply Now</span>
              <AnimatedArrow size={14} />
            </Link>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm px-5 py-3 rounded-full border border-white/15 transition-colors"
            >
              <span>Read Career Guides</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
