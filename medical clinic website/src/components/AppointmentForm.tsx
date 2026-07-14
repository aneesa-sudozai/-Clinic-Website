/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useInView } from "motion/react";
import { Calendar, Clock, MapPin, PhoneCall, CheckCircle2, AlertCircle } from "lucide-react";
import { CLINIC_INFO } from "../data";

// Available time slots
const TIME_SLOTS = [
  "08:30 AM - 09:30 AM",
  "09:30 AM - 10:30 AM",
  "10:30 AM - 11:30 AM",
  "01:00 PM - 02:00 PM",
  "02:00 PM - 03:00 PM",
  "03:00 PM - 04:00 PM",
  "04:00 PM - 05:00 PM"
];

interface AppointmentFormProps {
  preselectedService?: string;
}

export default function AppointmentForm({ preselectedService = "" }: AppointmentFormProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    date: "",
    timeSlot: "",
    serviceType: preselectedService,
    symptoms: "",
    patientType: "new" // "new" | "returning"
  });

  // Keep preselected service updated if prop changes
  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, serviceType: preselectedService }));
    }
  }, [preselectedService]);

  // Validation States
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear validation error when user types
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
      newErrors.name = "Full name is required";
    }

    // Basic phone validation (at least 10 digits/characters)
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/;
    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!phoneRegex.test(formData.phone.replace(/[\s\(\)\-\+]/g, ""))) {
      newErrors.phone = "Please enter a valid phone number";
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!formData.date) {
      newErrors.date = "Please select a preferred date";
    }

    if (!formData.timeSlot) {
      newErrors.timeSlot = "Please select a preferred time slot";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API submit delay
      setTimeout(() => {
        console.log("=== APPOINTMENT INTAKE RECEIVED ===");
        console.log("Patient Type:", formData.patientType);
        console.log("Patient Name:", formData.name);
        console.log("Contact Phone:", formData.phone);
        console.log("Contact Email:", formData.email);
        console.log("Appt Date:", formData.date);
        console.log("Appt Slot:", formData.timeSlot);
        console.log("Service Requested:", formData.serviceType || "Not Specified");
        console.log("Symptoms / Notes:", formData.symptoms || "None");
        console.log("====================================");

        setIsSubmitting(false);
        setIsSubmitted(true);
      }, 1000);
    }
  };

  const handleReset = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      date: "",
      timeSlot: "",
      serviceType: "",
      symptoms: "",
      patientType: "new"
    });
    setErrors({});
    setIsSubmitted(false);
  };

  // Prevent selecting past dates (min date is today)
  const getTodayString = () => {
    const today = new Date();
    const dd = String(today.getDate()).padStart(2, "0");
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const yyyy = today.getFullYear();
    return `${yyyy}-${mm}-${dd}`;
  };

  return (
    <section id="appointment" className="py-24 bg-white relative">
      {/* Soft backgrounds */}
      <div className="absolute top-24 left-0 w-72 h-72 rounded-full bg-brand-teal-light/20 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div
          ref={containerRef}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Clinic Information & Location Details Side Column (5 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col h-full justify-between gap-8"
          >
            <div>
              <span className="text-xs font-semibold text-brand-teal tracking-widest uppercase">
                Reserve Your Consult
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight mt-2">
                Begin your healing journey today.
              </h2>
              <p className="text-slate-500 font-sans mt-4 leading-relaxed text-sm sm:text-base">
                Request an appointment online by completing our intake coordinator form. A staff member will call you to confirm your specific slot within two business hours.
              </p>

              {/* Direct call banner */}
              <div className="mt-8 p-5 rounded-2xl bg-brand-sand border border-brand-sand-dark flex items-start gap-4 shadow-3xs">
                <div className="w-10 h-10 rounded-full bg-brand-teal/10 flex items-center justify-center text-brand-teal shrink-0">
                  <PhoneCall className="w-4.5 h-4.5" />
                </div>
                <div>
                  <h4 className="font-display font-semibold text-slate-800 text-sm">
                    Prefer booking by phone?
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    Speak directly with our concierge team during office hours at:
                  </p>
                  <a
                    href={`tel:${CLINIC_INFO.phone}`}
                    className="inline-block mt-1 text-sm font-bold text-brand-teal-dark hover:text-brand-teal hover:underline transition-all"
                  >
                    {CLINIC_INFO.phone}
                  </a>
                </div>
              </div>

              {/* Hours Grid */}
              <div className="mt-8 space-y-4">
                <h4 className="flex items-center gap-2 font-display font-semibold text-slate-800 text-xs uppercase tracking-widest">
                  <Clock className="w-4 h-4 text-brand-teal" />
                  Office Hours
                </h4>
                <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  {CLINIC_INFO.hours.map((h, idx) => (
                    <div key={idx} className="flex justify-between text-xs font-sans">
                      <span className="font-semibold text-slate-600">{h.days}</span>
                      <span className="text-slate-500">{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Address card */}
              <div className="mt-6 flex gap-3 text-xs text-slate-500">
                <MapPin className="w-4.5 h-4.5 text-brand-teal shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-slate-800 block">Clinic Location:</span>
                  <span className="leading-relaxed mt-0.5 block">{CLINIC_INFO.address}</span>
                </div>
              </div>
            </div>

            {/* Google Map integration */}
            <div className="rounded-2xl overflow-hidden border border-slate-200 shadow-sm aspect-video w-full">
              <iframe
                title="Verdant Clinic Location Map"
                src={CLINIC_INFO.googleMapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </motion.div>

          {/* Form Column (7 columns) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="lg:col-span-7 bg-white p-6 sm:p-10 rounded-3xl border border-slate-100 shadow-lg"
          >
            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.form
                  key="appointment-form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* Toggle for Patient Type (New vs Returning) */}
                  <div className="space-y-2">
                    <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                      Patient Status
                    </label>
                    <div className="p-1 bg-slate-100 rounded-lg flex relative">
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, patientType: "new" }))}
                        className={`flex-1 py-2 text-center text-xs font-semibold rounded-md transition-all cursor-pointer ${
                          formData.patientType === "new"
                            ? "bg-white text-brand-teal-dark shadow-2xs"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        I am a New Patient
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, patientType: "returning" }))}
                        className={`flex-1 py-2 text-center text-xs font-semibold rounded-md transition-all cursor-pointer ${
                          formData.patientType === "returning"
                            ? "bg-white text-brand-teal-dark shadow-2xs"
                            : "text-slate-500 hover:text-slate-800"
                        }`}
                      >
                        I am a Returning Patient
                      </button>
                    </div>
                  </div>

                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name-input" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="name-input"
                      type="text"
                      name="name"
                      placeholder="e.g. Eleanor Vance"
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

                  {/* Phone and Email row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="phone-input" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                        Phone Number <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="phone-input"
                        type="tel"
                        name="phone"
                        placeholder="e.g. (555) 000-0000"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border font-sans text-sm input-focus-effect ${
                          errors.phone ? "border-red-300" : "border-slate-200"
                        }`}
                      />
                      {errors.phone && (
                        <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email-input" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                        Email Address <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email-input"
                        type="email"
                        name="email"
                        placeholder="e.g. eleanor@example.com"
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
                  </div>

                  {/* Date and Time slot row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="date-input" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                        Preferred Date <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          id="date-input"
                          type="date"
                          name="date"
                          min={getTodayString()}
                          value={formData.date}
                          onChange={handleInputChange}
                          className={`w-full px-4 py-3 rounded-xl border font-sans text-sm input-focus-effect ${
                            errors.date ? "border-red-300" : "border-slate-200"
                          }`}
                        />
                      </div>
                      {errors.date && (
                        <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.date}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="time-select" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                        Preferred Time Slot <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="time-select"
                        name="timeSlot"
                        value={formData.timeSlot}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border font-sans text-sm bg-white input-focus-effect ${
                          errors.timeSlot ? "border-red-300" : "border-slate-200"
                        }`}
                      >
                        <option value="">Select a time slot...</option>
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.timeSlot && (
                        <p className="flex items-center gap-1.5 text-xs text-red-500 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          {errors.timeSlot}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Service Requested */}
                  <div className="space-y-1.5">
                    <label htmlFor="service-select" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Select Service / Specialty (Optional)
                    </label>
                    <select
                      id="service-select"
                      name="serviceType"
                      value={formData.serviceType}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 font-sans text-sm bg-white input-focus-effect"
                    >
                      <option value="">Select a clinical option...</option>
                      <option value="General Consultation">General Consultation</option>
                      <option value="Telemedicine & Online Care">Telemedicine & Online Care</option>
                      <option value="Diagnostic Testing">Diagnostic Testing</option>
                      <option value="Preventative Cardiology">Preventative Cardiology</option>
                      <option value="Follow-up & Continuity">Follow-up & Continuity</option>
                      <option value="Integrative Wellness Plan">Integrative Wellness Plan</option>
                    </select>
                  </div>

                  {/* Reason for Visit / Symptoms */}
                  <div className="space-y-1.5">
                    <label htmlFor="symptoms-input" className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                      Reason for Visit / Symptoms
                    </label>
                    <textarea
                      id="symptoms-input"
                      name="symptoms"
                      rows={3}
                      placeholder="Briefly describe your symptoms or reason for consulting Dr. Vance..."
                      value={formData.symptoms}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 font-sans text-sm input-focus-effect resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    id="submit-appointment"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-4 rounded-xl bg-brand-teal hover:bg-brand-teal-dark text-white font-sans text-base font-semibold shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-70 cursor-pointer text-center"
                  >
                    {isSubmitting ? "Processing Request..." : "Request Appointment"}
                  </button>
                </motion.form>
              ) : (
                /* Success State */
                <motion.div
                  key="success-card"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, type: "spring" }}
                  className="py-12 flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center text-brand-teal mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  
                  <h3 className="font-display font-bold text-slate-800 text-2xl">
                    Appointment Request Received
                  </h3>
                  
                  <p className="mt-4 text-slate-500 text-sm max-w-sm leading-relaxed font-sans">
                    Thank you, <strong className="text-slate-800">{formData.name}</strong>. Your clinical request for <strong className="text-slate-800">{formData.date}</strong> has been received by our coordinator team. We will call you shortly to confirm your slot.
                  </p>

                  <div className="mt-8 bg-slate-50 border border-slate-100 p-4 rounded-xl w-full max-w-sm text-left text-xs text-slate-500 space-y-2">
                    <div>
                      <span className="font-bold text-slate-700 block">Requested Intake Details:</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Status:</span>
                      <span className="font-semibold capitalize text-slate-700">{formData.patientType} Patient</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Preferred Slot:</span>
                      <span className="font-semibold text-slate-700">{formData.timeSlot}</span>
                    </div>
                    {formData.serviceType && (
                      <div className="flex justify-between">
                        <span>Clinical Path:</span>
                        <span className="font-semibold text-slate-700">{formData.serviceType}</span>
                      </div>
                    )}
                  </div>

                  <button
                    id="btn-new-appt"
                    onClick={handleReset}
                    className="mt-8 px-6 py-2.5 rounded-lg border border-slate-200 hover:border-slate-300 text-xs font-semibold text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    Request Another Appointment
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
