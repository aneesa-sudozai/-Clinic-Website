/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Award, GraduationCap, Building2, CheckCircle } from "lucide-react";
import { DOCTOR_PROFILE } from "../data";
import doctorImg from "../assets/images/doctor_portrait_1784027885325.jpg";

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  return (
    <section
      id="about"
      className="py-24 bg-brand-sand border-y border-slate-100 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={containerRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
        >
          {/* Doctor Portrait Image with clean modern styling */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-sm">
              {/* Soft decorative background frame */}
              <div className="absolute inset-0 bg-brand-teal/5 rounded-3xl translate-x-4 translate-y-4 -z-10" />
              
              <div className="rounded-3xl overflow-hidden shadow-lg border border-slate-100 aspect-[3/4]">
                <img
                  src={doctorImg}
                  alt={DOCTOR_PROFILE.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover select-none hover:scale-102 transition-transform duration-500"
                />
              </div>

              {/* Float Badge for Board Certified status */}
              <div className="absolute -bottom-5 -right-3 bg-white py-3 px-4 rounded-xl shadow-md border border-slate-100 flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal">
                  <Award className="w-4.5 h-4.5" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Credentials</p>
                  <p className="text-xs font-semibold text-slate-800">Double Board Certified</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio & Details Column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col"
          >
            <span className="text-xs font-semibold text-brand-teal tracking-widest uppercase mb-2">
              Meet the Practitioner
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
              {DOCTOR_PROFILE.name}
            </h2>
            <p className="text-base text-brand-teal-dark font-medium mt-1">
              {DOCTOR_PROFILE.credentials}
            </p>

            {/* Main bio text */}
            <p className="mt-6 font-sans text-slate-600 leading-relaxed text-base">
              {DOCTOR_PROFILE.bio}
            </p>

            <hr className="my-8 border-slate-200/60" />

            {/* Education & Affiliation details grids */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Education section */}
              <div>
                <h4 className="flex items-center gap-2 font-display font-semibold text-slate-800 text-sm tracking-wide uppercase mb-4">
                  <GraduationCap className="w-4.5 h-4.5 text-brand-teal" />
                  Education & Training
                </h4>
                <ul className="space-y-3">
                  {DOCTOR_PROFILE.education.map((edu, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal mt-1.5 shrink-0" />
                      <span className="leading-normal">{edu}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Affiliations section */}
              <div>
                <h4 className="flex items-center gap-2 font-display font-semibold text-slate-800 text-sm tracking-wide uppercase mb-4">
                  <Building2 className="w-4.5 h-4.5 text-brand-teal" />
                  Professional Affiliations
                </h4>
                <ul className="space-y-3">
                  {DOCTOR_PROFILE.affiliations.map((aff, idx) => (
                    <li key={idx} className="flex gap-2.5 items-start text-xs text-slate-600">
                      <CheckCircle className="w-3.5 h-3.5 text-brand-teal mt-0.5 shrink-0" />
                      <span className="leading-normal font-medium">{aff}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Affiliation/Credential seal badge placeholders */}
            <div className="mt-10 pt-6 border-t border-slate-200/60">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
                Clinical Certifications & Board Seals
              </p>
              <div className="flex flex-wrap gap-4 items-center">
                <div className="py-2.5 px-4 rounded-lg bg-white border border-slate-200/60 flex items-center gap-2.5 shadow-2xs">
                  <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <span className="text-[10px] font-mono font-bold">AB</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-600">ABIM Board Certified</span>
                </div>
                <div className="py-2.5 px-4 rounded-lg bg-white border border-slate-200/60 flex items-center gap-2.5 shadow-2xs">
                  <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <span className="text-[10px] font-mono font-bold">IF</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-600">IFM Practitioner</span>
                </div>
                <div className="py-2.5 px-4 rounded-lg bg-white border border-slate-200/60 flex items-center gap-2.5 shadow-2xs">
                  <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <span className="text-[10px] font-mono font-bold">JH</span>
                  </div>
                  <span className="text-xs font-semibold text-slate-600">Johns Hopkins Alum</span>
                </div>
              </div>
              <p className="text-[10px] italic text-slate-400 mt-2">
                *Official verification credentials are fully accredited and available upon patient request.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
