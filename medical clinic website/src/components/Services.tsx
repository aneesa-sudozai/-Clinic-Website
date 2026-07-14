/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { motion, useInView } from "motion/react";
import { 
  Stethoscope, 
  Video, 
  Activity, 
  Heart, 
  Calendar, 
  FileText,
  ArrowRight,
  ChevronRight
} from "lucide-react";
import { SERVICES, ServiceItem } from "../data";

// Type-safe static icon mapping to satisfy strict named import rules
const IconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Stethoscope: Stethoscope,
  Video: Video,
  Activity: Activity,
  Heart: Heart,
  Calendar: Calendar,
  FileText: FileText
};

interface ServicesProps {
  onServiceSelect?: (serviceTitle: string) => void;
}

export default function Services({ onServiceSelect }: ServicesProps) {
  const headingRef = useRef<HTMLDivElement>(null);
  const isHeadingInView = useInView(headingRef, { once: true, amount: 0.2 });

  const handleCardClick = (serviceTitle: string) => {
    if (onServiceSelect) {
      onServiceSelect(serviceTitle);
    } else {
      // Fallback: smooth scroll to booking section
      const element = document.getElementById("appointment");
      if (element) {
        const offset = 80;
        const bodyRect = document.body.getBoundingClientRect().top;
        const elementRect = element.getBoundingClientRect().top;
        const elementPosition = elementRect - bodyRect;
        const offsetPosition = elementPosition - offset;
        window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      }
    }
  };

  return (
    <section id="services" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section with scroll-in animation */}
        <div ref={headingRef} className="text-center max-w-2xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold text-brand-teal tracking-widest uppercase"
          >
            Clinical Excellence
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-display text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight mt-2"
          >
            Specialized Medical Services
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={isHeadingInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-slate-500 font-sans mt-4 leading-relaxed text-sm sm:text-base"
          >
            We deliver highly specialized treatment pathways tailored to your unique biological blueprint, combining internal medicine with state-of-the-art diagnostics.
          </motion.p>
        </div>

        {/* Services Cards Grid with staggered entry animations */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service, index) => {
            const SpecificIcon = IconMap[service.iconName] || Stethoscope;
            
            return (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                IconComponent={SpecificIcon}
                onSelect={handleCardClick}
              />
            );
          })}
        </div>

        {/* Quick reminder text */}
        <div className="mt-12 text-center text-xs text-slate-400 font-medium font-sans">
          Don't see your specific concern listed?{" "}
          <a
            href="#contact"
            className="text-brand-teal hover:text-brand-teal-dark underline font-semibold transition-colors"
          >
            Contact our coordinators
          </a>{" "}
          directly to inquire.
        </div>

      </div>
    </section>
  );
}

interface CardProps {
  service: ServiceItem;
  index: number;
  IconComponent: React.ComponentType<{ className?: string }>;
  onSelect: (title: string) => void;
  key?: string;
}

function ServiceCard({ service, index, IconComponent, onSelect }: CardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isCardInView = useInView(cardRef, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 25 }}
      animate={isCardInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1, ease: "easeOut" }}
      whileHover={{ y: -6 }}
      onClick={() => onSelect(service.title)}
      className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-100 shadow-2xs hover:shadow-lg hover:border-brand-teal/20 transition-all duration-300 cursor-pointer flex flex-col justify-between group"
    >
      <div>
        {/* Icon container with hover tilt effect */}
        <div className="w-12 h-12 rounded-xl bg-brand-teal-light flex items-center justify-center text-brand-teal mb-6 group-hover:bg-brand-teal group-hover:text-white transition-all duration-300">
          <IconComponent className="w-5.5 h-5.5 group-hover:rotate-6 transition-transform duration-300" />
        </div>

        <h3 className="font-display font-semibold text-slate-800 text-lg group-hover:text-brand-teal-dark transition-colors duration-200">
          {service.title}
        </h3>
        
        <p className="text-slate-500 text-sm font-sans mt-3 leading-relaxed">
          {service.description}
        </p>

        {/* Small bullets list of service details */}
        <ul className="mt-5 space-y-2 border-t border-slate-50 pt-4">
          {service.details.slice(0, 3).map((detail, dIdx) => (
            <li key={dIdx} className="flex items-center gap-2 text-xs text-slate-500">
              <ChevronRight className="w-3.5 h-3.5 text-brand-teal/70 shrink-0" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Booking visual indicator */}
      <div className="mt-8 pt-3 flex items-center gap-1 text-xs font-semibold text-brand-teal group-hover:translate-x-1.5 transition-transform duration-300">
        Book this service
        <ArrowRight className="w-3.5 h-3.5" />
      </div>
    </motion.div>
  );
}
