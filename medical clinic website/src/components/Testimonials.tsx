/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Star, MessageSquare } from "lucide-react";
import { TESTIMONIALS } from "../data";

export default function Testimonials() {
  const headingRef = useRef<HTMLDivElement>(null);
  const isHeadingInView = useInView(headingRef, { once: true, amount: 0.2 });

  return (
    <section
      id="testimonials"
      className="py-24 bg-brand-sand border-y border-slate-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div ref={headingRef} className="text-center max-w-xl mx-auto mb-16">
          <span className="text-xs font-semibold text-brand-teal tracking-widest uppercase">
            Patient Voices
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight mt-1.5">
            What Our Patients Say
          </h2>
          <p className="text-slate-500 font-sans mt-3 text-sm sm:text-base leading-relaxed">
            Real stories from adults who experienced our listening care model. In compliance with medical privacy standards, we only publish first names.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {TESTIMONIALS.map((testimonial, idx) => (
            <TestimonialCard
              key={testimonial.id}
              testimonial={testimonial}
              index={idx}
            />
          ))}
        </div>

        {/* Quiet footer note about HIPAA / Clinical integrity */}
        <div className="mt-12 text-center text-[10px] text-slate-400 font-sans leading-relaxed max-w-md mx-auto">
          *To preserve patient-practitioner confidentiality, names and diagnostic specifics have been slightly altered while retaining the exact medical sentiments expressed.
        </div>

      </div>
    </section>
  );
}

function TestimonialCard({ testimonial, index }: { testimonial: typeof TESTIMONIALS[0]; index: number; key?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isCardInView = useInView(cardRef, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 25 }}
      animate={isCardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 2) * 0.15, ease: "easeOut" }}
      className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-3xs hover:shadow-sm hover:border-slate-200 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Stars and Service details */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div className="flex items-center gap-0.5 text-amber-500">
            {[...Array(5)].map((_, starIdx) => (
              <Star key={starIdx} className="w-4 h-4 fill-amber-500 stroke-amber-500" />
            ))}
          </div>
          <span className="inline-flex px-2.5 py-1 rounded-full bg-brand-teal-light text-brand-teal-dark font-sans text-[10px] font-bold uppercase tracking-wider">
            {testimonial.service}
          </span>
        </div>

        {/* Testimonial Quote text */}
        <p className="text-slate-600 text-sm sm:text-base font-sans italic leading-relaxed">
          "{testimonial.text}"
        </p>
      </div>

      {/* Patient Name and metadata footer */}
      <div className="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-500 text-xs font-bold font-display">
            {testimonial.name[0]}
          </div>
          <div>
            <h4 className="font-display font-semibold text-slate-800 text-sm leading-none">
              {testimonial.name}
            </h4>
            <p className="text-[10px] text-slate-400 mt-1 font-medium">Verified Patient</p>
          </div>
        </div>
        <span className="text-xs text-slate-400 font-sans">{testimonial.date}</span>
      </div>
    </motion.div>
  );
}
