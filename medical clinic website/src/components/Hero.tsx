/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, animate } from "motion/react";
import { Phone, ArrowRight, Shield } from "lucide-react";
import { CLINIC_INFO } from "../data";

// Import real clinical editorial images generated for the sequence
import doctorPortraitMain from "../assets/images/doctor_portrait_main_1784029658739.jpg";
import doctorConsulting from "../assets/images/doctor_consulting_1784029603759.jpg";
import doctorExamining from "../assets/images/doctor_examining_1784029618291.jpg";
import doctorTreatment from "../assets/images/doctor_treatment_1784029631114.jpg";
import doctorReassurance from "../assets/images/doctor_reassurance_1784029644293.jpg";

// Sequence of doctor photos representing different moments of care
const HERO_IMAGES = [
  {
    /* REPLACE: real clinic photo here */
    url: doctorPortraitMain,
    moment: "Trust",
    caption: "Dr. Evelyn Vance, MD — Double-board-certified specialist providing dedicated clinical expertise"
  },
  {
    /* REPLACE: real clinic photo here */
    url: doctorConsulting,
    moment: "Consultation",
    caption: "Deeply listening to your story and discussing personalized pathways to long-term wellness"
  },
  {
    /* REPLACE: real clinic photo here */
    url: doctorExamining,
    moment: "Examination",
    caption: "Thorough clinical checks using modern diagnostics and unhurried patient-first methods"
  },
  {
    /* REPLACE: real clinic photo here */
    url: doctorTreatment,
    moment: "In Treatment",
    caption: "Focused, high-precision therapies and modern clinical medical procedures"
  },
  {
    /* REPLACE: real clinic photo here */
    url: doctorReassurance,
    moment: "Recovery & Care",
    caption: "Warm reassurance and comprehensive, individualized recovery planning"
  }
];

const TRUST_STATS = [
  { value: 15, suffix: "+", label: "Years Experience" },
  { value: 5000, suffix: "+", label: "Patients Treated" },
  { value: 4.9, suffix: "★", label: "Patient Rating" }
];

interface HeroProps {
  onBookClick?: () => void;
}

/**
 * TrustStatCard handles individual counting-up statistics with zero scroll-trigger requirements
 * since they reside entirely above the fold. It uses glassmorphism for dark background readability.
 */
function TrustStatCard({
  value,
  suffix,
  label,
  index,
  prefersReducedMotion
}: {
  value: number;
  suffix: string;
  label: string;
  index: number;
  prefersReducedMotion: boolean;
  key?: React.Key;
}) {
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? value : 0);

  useEffect(() => {
    if (prefersReducedMotion) return;

    // Trigger count-up animation immediately upon component mounting
    const controls = animate(0, value, {
      duration: 1.5,
      delay: 0.6 + index * 0.1, // sync with card stagger entry
      ease: "easeOut",
      onUpdate: (latest) => {
        if (value % 1 !== 0) {
          setDisplayValue(Number(latest.toFixed(1)));
        } else {
          setDisplayValue(Math.floor(latest));
        }
      }
    });

    return () => controls.stop();
  }, [value, index, prefersReducedMotion]);

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: prefersReducedMotion ? 0 : 0.6 + index * 0.1 }}
      className="bg-slate-950/30 backdrop-blur-md px-4 py-3 rounded-xl border border-white/5 shadow-md flex flex-col items-start min-w-[105px] sm:min-w-[125px]"
    >
      <div className="flex items-baseline gap-0.5">
        <span className="font-mono text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {displayValue}
        </span>
        <span className="font-mono text-lg sm:text-xl font-bold text-brand-teal">{suffix}</span>
      </div>
      <p className="text-[9px] sm:text-[10px] text-slate-300 font-semibold mt-0.5 leading-tight uppercase tracking-wider">
        {label}
      </p>
    </motion.div>
  );
}

export default function Hero({ onBookClick }: HeroProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);
    
    const listener = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    // Autoplay logic for the background slideshow
    if (prefersReducedMotion) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
      }, 6000);
      return () => clearInterval(interval);
    }

    if (isHovered) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 2200); // Hold each image for ~2.2s (faster rotation)

    return () => clearInterval(interval);
  }, [isHovered, prefersReducedMotion]);

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  const handleBookClick = () => {
    if (onBookClick) {
      onBookClick();
    } else {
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

  // Ken Burns subtle scale zoom combined with crossfade (optimized for 2.2s rotation)
  const imageVariants = {
    initial: {
      opacity: 0,
      scale: 1.0
    },
    animate: {
      opacity: 1,
      scale: prefersReducedMotion ? 1.0 : 1.03,
      transition: {
        opacity: { duration: prefersReducedMotion ? 1.0 : 0.6, ease: "easeInOut" },
        scale: { duration: prefersReducedMotion ? 0 : 2.2, ease: "linear" }
      }
    },
    exit: {
      opacity: 0,
      scale: prefersReducedMotion ? 1.0 : 1.03,
      transition: {
        opacity: { duration: prefersReducedMotion ? 1.0 : 0.6, ease: "easeInOut" }
      }
    }
  };

  // Headline staggering setup
  const headlinePart1 = "Caring for your health,".split(" ");
  const headlinePart2 = "grounded in trust.".split(" ");

  return (
    <section
      id="hero"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative min-h-screen w-full overflow-hidden bg-slate-950 flex items-center justify-start"
    >
      {/* 
        === FULL-BLEED BACKGROUND IMAGE SEQUENCE ===
        Fills the entire background (width: 100%, height: 100%) behind the text content.
      */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden select-none pointer-events-none">
        <AnimatePresence initial={false}>
          <motion.img
            key={currentIndex}
            src={HERO_IMAGES[currentIndex].url}
            alt={HERO_IMAGES[currentIndex].caption}
            variants={imageVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
        </AnimatePresence>

        {/* 
          VIGNETTE & GRADIENT OVERLAYS:
          Provides dual-directional light shaping to make white overlay text highly readable.
          We use a heavy, clean dark gradient starting from the left (text side) fading out to the right.
        */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/70 to-slate-950/20 sm:from-slate-950/95 sm:via-slate-950/75 sm:to-slate-950/15 z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-transparent to-slate-950/30 z-10" />
      </div>

      {/* Main Content Area: Left-aligned, wide, and spacious for a clean & minimal feel */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-24 sm:py-32">
        <div className="max-w-2xl lg:max-w-3xl flex flex-col items-start">
          
          {/* Subtitle / Practice Tagline */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.05 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-brand-teal/20 text-brand-teal-light border border-brand-teal/20 font-sans text-xs font-semibold uppercase tracking-widest mb-6"
          >
            <Shield className="w-3.5 h-3.5 text-brand-teal" />
            Patient-First Medical Practice
          </motion.div>

          {/* Reassuring Headline: Word-by-word staggering */}
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-tight">
            <span className="block mb-1">
              {headlinePart1.map((word, idx) => (
                <motion.span
                  key={`part1-${idx}`}
                  initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : 0.15 + idx * 0.05,
                    ease: "easeOut"
                  }}
                  className="inline-block mr-2.5 sm:mr-3.5"
                >
                  {word}
                </motion.span>
              ))}
            </span>
            <span className="block text-brand-teal">
              {headlinePart2.map((word, idx) => (
                <motion.span
                  key={`part2-${idx}`}
                  initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: prefersReducedMotion ? 0 : 0.15 + (headlinePart1.length + idx) * 0.05,
                    ease: "easeOut"
                  }}
                  className="inline-block mr-2.5 sm:mr-3.5"
                >
                  {word}
                </motion.span>
              ))}
            </span>
          </h1>

          {/* Minimal, elegant Subheadline */}
          <motion.p
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.45 }}
            className="mt-6 font-sans text-base sm:text-lg text-slate-200 max-w-xl sm:max-w-2xl leading-relaxed"
          >
            Welcome to Verdant Integrative Medicine. We provide modern clinical expertise with an unhurried, listening approach. Because true healing starts with feeling heard and understood.
          </motion.p>

          {/* Clean Action Buttons */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: prefersReducedMotion ? 0 : 0.55 }}
            className="mt-8 flex flex-wrap gap-4 items-center"
          >
            <button
              id="hero-book-cta"
              onClick={handleBookClick}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-brand-teal text-white hover:bg-brand-teal-dark font-sans text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group"
            >
              Book an Appointment
              <ArrowRight className="w-4.5 h-4.5 group-hover:translate-x-1 transition-transform" />
            </button>

            <a
              id="hero-phone-cta"
              href={`tel:${CLINIC_INFO.phone}`}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 backdrop-blur-md border border-white/10 text-white hover:bg-white/20 hover:border-white/25 font-sans text-base font-semibold shadow-xs hover:shadow-sm transition-all duration-300 hover:-translate-y-0.5"
            >
              <Phone className="w-4.5 h-4.5 text-brand-teal" />
              Call Now
            </a>
          </motion.div>

          {/* Minimalist Stats Row: Sitting cleanly under the buttons with dark-glassmorphic blocks */}
          <div className="flex flex-wrap gap-4 mt-12 sm:mt-16">
            {TRUST_STATS.map((stat, idx) => (
              <TrustStatCard
                key={idx}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                index={idx}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </div>

        </div>
      </div>

      {/* 
        === FLOATING CAPTIONS & PROGRESS INDICATORS ===
        Anchored cleanly on the bottom right corner of the screen so that the center of the hero feels completely open and minimal.
      */}
      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-30 hidden md:flex flex-col items-end gap-3.5 max-w-sm sm:max-w-md bg-slate-950/40 backdrop-blur-md border border-white/5 p-4 rounded-2xl shadow-2xl">
        {/* Dynamic moment text fading in sync with the slide change */}
        <div className="flex flex-col items-end text-right">
          <AnimatePresence mode="wait">
            <motion.span
              key={`moment-${currentIndex}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.3 }}
              className="text-[10px] font-bold text-brand-teal uppercase tracking-widest flex items-center gap-1.5 mb-1"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal animate-pulse" />
              {HERO_IMAGES[currentIndex].moment}
            </motion.span>
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.p
              key={`caption-${currentIndex}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-white/80 text-xs font-medium leading-normal"
            >
              {HERO_IMAGES[currentIndex].caption}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Carousel indicator dots */}
        <div className="flex gap-2">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className="group relative flex items-center justify-center py-1.5 focus:outline-hidden cursor-pointer"
              aria-label={`Go to slide ${index + 1}`}
            >
              <span
                className="h-1 rounded-full transition-all duration-500 ease-out"
                style={{
                  width: currentIndex === index ? "1.25rem" : "0.35rem",
                  backgroundColor: currentIndex === index ? "#0d9488" : "rgba(255, 255, 255, 0.25)"
                }}
              />
            </button>
          ))}
        </div>

        {/* Desktop Pause Indicator */}
        {!prefersReducedMotion && (
          <div className="text-[8px] text-slate-400 font-bold uppercase tracking-widest mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            Hovered — Sequence Paused
          </div>
        )}
      </div>

      {/* Mobile Caption Indicator (Rendered at the bottom, centered on smaller viewport) */}
      <div className="absolute bottom-4 left-4 right-4 z-30 md:hidden flex flex-col items-center gap-2 bg-slate-950/40 backdrop-blur-md border border-white/5 p-3 rounded-xl">
        <AnimatePresence mode="wait">
          <motion.p
            key={`mob-caption-${currentIndex}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-white/85 text-[11px] font-medium text-center leading-normal"
          >
            <span className="text-brand-teal font-bold mr-1.5">[{HERO_IMAGES[currentIndex].moment}]</span>
            {HERO_IMAGES[currentIndex].caption}
          </motion.p>
        </AnimatePresence>
        
        <div className="flex gap-2.5">
          {HERO_IMAGES.map((_, index) => (
            <button
              key={index}
              onClick={() => handleDotClick(index)}
              className="p-1 focus:outline-hidden cursor-pointer"
              aria-label={`Go to slide ${index + 1}`}
            >
              <span
                className="block h-1 rounded-full transition-all duration-300"
                style={{
                  width: currentIndex === index ? "1rem" : "0.3rem",
                  backgroundColor: currentIndex === index ? "#0d9488" : "rgba(255, 255, 255, 0.25)"
                }}
              />
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
