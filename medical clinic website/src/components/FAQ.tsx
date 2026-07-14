/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { HelpCircle, ChevronDown } from "lucide-react";
import { FAQS, CLINIC_INFO } from "../data";

export default function FAQ() {
  const headingRef = useRef<HTMLDivElement>(null);
  const isHeadingInView = useInView(headingRef, { once: true, amount: 0.2 });

  // Accordion state - only one open at a time
  const [openId, setOpenId] = useState<string | null>("faq-1");

  const toggleFAQ = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 bg-white relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Heading Section */}
        <div ref={headingRef} className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-semibold text-brand-teal tracking-widest uppercase">
            Inquiries
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight mt-1.5">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-500 font-sans mt-3 text-sm sm:text-base">
            Can't find what you are looking for? Our administrative team is always ready to assist via phone or email.
          </p>
        </div>

        {/* Accordions Stack */}
        <div className="space-y-4 border border-slate-100 rounded-2xl p-4 sm:p-6 bg-slate-50">
          {FAQS.map((faq, index) => {
            const isOpen = openId === faq.id;
            
            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-white rounded-xl border border-slate-200/60 overflow-hidden shadow-3xs hover:border-slate-300 transition-colors duration-200"
              >
                {/* Header Button (Keyboard accessible) */}
                <button
                  type="button"
                  id={`faq-btn-${faq.id}`}
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="w-full py-4.5 px-5 sm:px-6 flex items-center justify-between text-left cursor-pointer select-none group focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                >
                  <span className="font-display font-semibold text-slate-800 text-sm sm:text-base pr-4 group-hover:text-brand-teal transition-colors">
                    {faq.question}
                  </span>
                  
                  {/* Rotating Chevron */}
                  <div className={`w-7 h-7 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:text-brand-teal group-hover:bg-brand-teal-light transition-all duration-300 ${isOpen ? "rotate-180 text-brand-teal bg-brand-teal-light" : ""}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {/* Animated Collapsible Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      role="region"
                      aria-labelledby={`faq-btn-${faq.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 sm:px-6 pb-5 pt-1 text-slate-500 font-sans text-xs sm:text-sm leading-relaxed border-t border-slate-50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>

        {/* Small reassurance callout */}
        <div className="mt-10 p-5 rounded-2xl bg-brand-teal-light/20 border border-brand-teal-light text-center max-w-lg mx-auto">
          <p className="text-xs text-brand-teal-dark font-sans leading-relaxed">
            Have a question about specific chronic treatments, telemedicine setups, or out-of-network benefits? 
            Please call our receptionist desk at <strong>{CLINIC_INFO.phone}</strong> for detailed explanations.
          </p>
        </div>

      </div>
    </section>
  );
}
