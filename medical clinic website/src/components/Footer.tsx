/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { HeartPulse, Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Shield } from "lucide-react";
import { CLINIC_INFO } from "../data";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer id="footer" className="bg-slate-900 text-slate-400 font-sans pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core footer layout grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-slate-800">
          
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-brand-teal/20 flex items-center justify-center text-brand-teal shrink-0">
                <HeartPulse className="w-5.5 h-5.5" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-semibold text-white text-lg tracking-tight leading-none">
                  Verdant
                </span>
                <span className="text-[10px] font-medium text-brand-teal tracking-wider uppercase mt-0.5">
                  Integrative Clinic
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
              Providing personalized, integrative healthcare. We believe in high-standard clinical science paired with an empathetic, unhurried patient listening approach.
            </p>

            {/* Social media icons */}
            <div className="flex gap-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-brand-teal hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Facebook Profile"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-brand-teal hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="Instagram Profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 rounded-full bg-slate-800 hover:bg-brand-teal hover:text-white flex items-center justify-center transition-all duration-300"
                aria-label="LinkedIn Professional Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleLinkClick(e, "#about")}
                  className="hover:text-white transition-colors"
                >
                  Doctor Profile
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  onClick={(e) => handleLinkClick(e, "#services")}
                  className="hover:text-white transition-colors"
                >
                  Medical Services
                </a>
              </li>
              <li>
                <a
                  href="#credentials"
                  onClick={(e) => handleLinkClick(e, "#credentials")}
                  className="hover:text-white transition-colors"
                >
                  Why Choose Us
                </a>
              </li>
              <li>
                <a
                  href="#appointment"
                  onClick={(e) => handleLinkClick(e, "#appointment")}
                  className="hover:text-white transition-colors"
                >
                  Request Appointment
                </a>
              </li>
              <li>
                <a
                  href="#testimonials"
                  onClick={(e) => handleLinkClick(e, "#testimonials")}
                  className="hover:text-white transition-colors"
                >
                  Patient Reviews
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  onClick={(e) => handleLinkClick(e, "#faq")}
                  className="hover:text-white transition-colors"
                >
                  FAQs Accordion
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Clinical Hours
            </h4>
            <div className="space-y-2 text-xs">
              {CLINIC_INFO.hours.map((h, idx) => (
                <div key={idx} className="flex justify-between border-b border-slate-800/60 pb-1.5">
                  <span className="text-slate-400 font-medium">{h.days}:</span>
                  <span className="text-slate-300">{h.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Column 4: Contact details */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-white text-xs uppercase tracking-wider">
              Get In Touch
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                <span className="leading-relaxed">{CLINIC_INFO.address}</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-brand-teal shrink-0" />
                <a href={`tel:${CLINIC_INFO.phone}`} className="hover:text-white transition-colors">
                  {CLINIC_INFO.phone}
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-brand-teal shrink-0" />
                <a href={`mailto:${CLINIC_INFO.email}`} className="hover:text-white transition-colors text-ellipsis overflow-hidden">
                  {CLINIC_INFO.email}
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Emergency Alert Row */}
        <div className="py-6 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-rose-400">
            <Shield className="w-5 h-5 shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-wider font-display">
              Medical Emergency Warning
            </span>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-xs text-slate-400">
              Is this a life-threatening crisis? Do not wait for online appointments. Call{" "}
              <a
                href={`tel:${CLINIC_INFO.emergencyPhone}`}
                className="text-rose-400 hover:text-rose-300 font-bold underline ml-1 font-mono text-sm"
              >
                {CLINIC_INFO.emergencyPhone}
              </a>{" "}
              directly or head to your nearest ER.
            </p>
          </div>
        </div>

        {/* Footer bottom copyright & accreditation info */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            &copy; {currentYear} {CLINIC_INFO.name}. All rights reserved.
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="#privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
            <span>&bull;</span>
            <a href="#terms" className="hover:text-slate-300 transition-colors">Terms of Service</a>
            <span>&bull;</span>
            <a href="#accessibility" className="hover:text-slate-300 transition-colors">Accessibility Statement</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
