/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import CredentialsStrip from "./components/CredentialsStrip";
import AppointmentForm from "./components/AppointmentForm";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  // State for pre-selecting a service from the specialties grid
  const [selectedService, setSelectedService] = useState("");

  const handleServiceSelect = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    
    // Smooth scroll to appointment intake section
    const element = document.getElementById("appointment");
    if (element) {
      const offset = 80; // offset of the sticky navbar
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

  const handleBookFromHeroAndNav = () => {
    // Reset service state or leave as is, scroll to booking
    setSelectedService("");
    const element = document.getElementById("appointment");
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
    <div id="app-root" className="min-h-screen bg-white text-slate-800 antialiased selection:bg-brand-teal-light selection:text-brand-teal-dark overflow-x-hidden">
      {/* Sticky Top-level Header & Mobile Drawer Navigation */}
      <Navbar onBookClick={handleBookFromHeroAndNav} />

      {/* Main Single-page flow content panels */}
      <main id="main-content">
        
        {/* HERO SECTION: Credibility Headline, CTA triggers, Clinic Graphic Image frame, Counters strip */}
        <Hero onBookClick={handleBookFromHeroAndNav} />

        {/* ABOUT SECTION: Board Credentials biography, seals badges (Sand background) */}
        <About />

        {/* SERVICES GRID: Structured treatment descriptions, hover motion cards */}
        <Services onServiceSelect={handleServiceSelect} />

        {/* CREDENTIALS / WHY CHOOSE US: Staggered trust markers, accepted insurance carriers (Sand background) */}
        <CredentialsStrip />

        {/* APPOINTMENT FORM: intake forms, dynamic pre-fills, client validation, google map integration */}
        <AppointmentForm preselectedService={selectedService} />

        {/* TESTIMONIALS GRID: privacy-first patient ratings & verified opinions (Sand background) */}
        <Testimonials />

        {/* FAQ ACCORDION: Expandable keyboard accessible FAQ items */}
        <FAQ />

        {/* CONTACT & INQUIRY SECTION: secondary general inquiries form, contact details (Sand background) */}
        <Contact />

      </main>

      {/* FOOTER: quick navigation links, copyright, emergency helpline warning */}
      <Footer />
    </div>
  );
}
