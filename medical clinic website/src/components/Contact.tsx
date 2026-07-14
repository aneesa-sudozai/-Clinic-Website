/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { CLINIC_INFO } from "../data";

export default function Contact() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Your name is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message text is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      setTimeout(() => {
        console.log("=== GENERAL INQUIRY RECEIVED ===");
        console.log("Inquirer Name:", formData.name);
        console.log("Inquirer Email:", formData.email);
        console.log("Message / Question:", formData.message);
        console.log("================================");

        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 800);
    }
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", message: "" });
    setIsSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="py-24 bg-brand-sand border-y border-slate-100 relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={containerRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Contact details & working hours details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 space-y-8"
          >
            <div>
              <span className="text-xs font-semibold text-brand-teal tracking-widest uppercase">
                Connect With Us
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight mt-1.5">
                Reach Out to Our Care Team
              </h2>
              <p className="text-slate-500 font-sans mt-4 text-sm leading-relaxed">
                Have a general question, billing inquiry, or need to send clinical records? Please use the form or contact our desk during working hours.
              </p>
            </div>

            {/* Structured info cards */}
            <div className="space-y-4">
              {/* Phone */}
              <div className="flex gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-3xs hover:shadow-xs transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-brand-teal-light flex items-center justify-center text-brand-teal shrink-0">
                  <Phone className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-slate-800 text-xs uppercase tracking-wider">
                    Direct Line
                  </h4>
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="text-sm font-semibold text-brand-teal-dark hover:text-brand-teal mt-1 block"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-3xs hover:shadow-xs transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-brand-teal-light flex items-center justify-center text-brand-teal shrink-0">
                  <Mail className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-slate-800 text-xs uppercase tracking-wider">
                    Inquiries Email
                  </h4>
                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="text-sm font-semibold text-brand-teal-dark hover:text-brand-teal mt-1 block"
                  >
                    {CLINIC_INFO.email}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex gap-4 p-4 rounded-xl bg-white border border-slate-100 shadow-3xs hover:shadow-xs transition-shadow">
                <div className="w-10 h-10 rounded-lg bg-brand-teal-light flex items-center justify-center text-brand-teal shrink-0">
                  <MapPin className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-slate-800 text-xs uppercase tracking-wider">
                    Our Location
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 leading-normal">
                    {CLINIC_INFO.address}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Map embed notice */}
            <div className="p-4 rounded-xl bg-teal-50/50 border border-brand-teal-light/20">
              <p className="text-[11px] text-slate-500 leading-normal">
                Need visual driving directions? Please check the interactive Google Map located right beside our <strong>Appointment Scheduling form</strong> above.
              </p>
            </div>
          </motion.div>

          {/* Form container */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-100 shadow-md"
          >
            <h3 className="font-display font-semibold text-slate-800 text-lg mb-6 border-b border-slate-50 pb-4">
              Send a General Inquiry
            </h3>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="inquiry-form"
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-name" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      name="name"
                      placeholder="e.g. John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border font-sans text-sm input-focus-effect ${
                        errors.name ? "border-red-300" : "border-slate-200"
                      }`}
                    />
                    {errors.name && (
                      <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-email" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="inquiry-email"
                      type="email"
                      name="email"
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border font-sans text-sm input-focus-effect ${
                        errors.email ? "border-red-300" : "border-slate-200"
                      }`}
                    />
                    {errors.email && (
                      <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="inquiry-message" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Your Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="inquiry-message"
                      name="message"
                      rows={4}
                      placeholder="Type your message, query, or comments here..."
                      value={formData.message}
                      onChange={handleInputChange}
                      className={`w-full px-4 py-3 rounded-xl border font-sans text-sm input-focus-effect resize-none ${
                        errors.message ? "border-red-300" : "border-slate-200"
                      }`}
                    />
                    {errors.message && (
                      <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Submit */}
                  <button
                    id="submit-inquiry"
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-brand-teal text-white hover:bg-brand-teal-dark font-sans text-sm font-semibold shadow-sm hover:shadow-md transition-all duration-300 disabled:opacity-70 cursor-pointer"
                  >
                    {isSubmitting ? (
                      "Sending Message..."
                    ) : (
                      <>
                        Send Message
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </motion.form>
              ) : (
                /* Success Message */
                <motion.div
                  key="inquiry-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className="py-10 flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-brand-teal mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-slate-800 text-lg">
                    Message Sent Successfully
                  </h4>
                  <p className="mt-3 text-slate-500 text-xs sm:text-sm font-sans max-w-sm leading-relaxed">
                    Thank you, <strong className="text-slate-800">{formData.name}</strong>. Your inquiry has been dispatched to our receptionist desk. We will reach back to you via your email (<strong className="text-slate-800">{formData.email}</strong>) shortly.
                  </p>
                  <button
                    id="btn-new-inquiry"
                    onClick={handleReset}
                    className="mt-6 px-4 py-2 rounded-lg border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-500 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
