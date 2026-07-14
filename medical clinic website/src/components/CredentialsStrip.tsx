/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { ShieldCheck, Clock, Award, CheckSquare } from "lucide-react";
import { TRUST_SIGNALS, INSURANCE_PROVIDERS } from "../data";

const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  ShieldCheck: ShieldCheck,
  Clock: Clock,
  Award: Award
};

export default function CredentialsStrip() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  return (
    <section
      id="credentials"
      className="py-20 bg-brand-sand border-b border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Title - Restrained, quiet credibility */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <span className="text-xs font-semibold text-brand-teal tracking-widest uppercase">
            Quality Assurance
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-800 tracking-tight mt-1.5">
            Why Patients Choose Our Practice
          </h2>
          <p className="text-slate-500 font-sans text-xs sm:text-sm mt-2">
            Every clinical decision, consultation length, and hygiene protocol is optimized for your safety and medical outcome.
          </p>
        </div>

        {/* Credentials Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-16"
        >
          {TRUST_SIGNALS.map((signal, index) => {
            const SpecificIcon = IconMap[signal.iconName] || ShieldCheck;
            
            return (
              <motion.div
                key={signal.id}
                id={`trust-signal-${signal.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
                className="bg-white p-6 rounded-2xl border border-slate-200/60 shadow-2xs hover:shadow-xs transition-shadow duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-teal-light flex items-center justify-center text-brand-teal shrink-0">
                    <SpecificIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-slate-800 text-sm tracking-tight">
                      {signal.title}
                    </h3>
                    <p className="text-slate-500 text-xs sm:text-sm font-sans mt-2 leading-relaxed">
                      {signal.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Insurance Accepted Mini-Section */}
        <div className="border-t border-slate-200/60 pt-10">
          <div className="text-center max-w-sm mx-auto mb-6">
            <h4 className="font-display font-semibold text-slate-600 text-[11px] uppercase tracking-widest">
              Insurance Partnerships Accepted
            </h4>
            <p className="text-[11px] text-slate-400 mt-1">
              Verify eligibility in real-time or check with your carrier.
            </p>
          </div>

          {/* Insurance Logo Cards Row */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {INSURANCE_PROVIDERS.map((provider) => (
              <div
                key={provider.id}
                className="py-3 px-4 rounded-xl bg-white border border-slate-200/40 hover:border-slate-200 transition-colors duration-200 flex items-center justify-center gap-2 group cursor-default shadow-3xs"
              >
                {/* Decorative minimal vector logo icon inside placeholder */}
                <div className="w-4 h-4 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 shrink-0 group-hover:bg-brand-teal-light group-hover:text-brand-teal transition-all duration-300">
                  <CheckSquare className="w-2.5 h-2.5" />
                </div>
                <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-700 transition-colors">
                  {provider.name}
                </span>
              </div>
            ))}
          </div>

          {/* Placement Notice */}
          <p className="text-center text-[10px] text-slate-400 italic mt-4">
            *Logo placeholders. Please replace these cards with your actual contracted insurance carrier branding assets before deployment.
          </p>
        </div>

      </div>
    </section>
  );
}
