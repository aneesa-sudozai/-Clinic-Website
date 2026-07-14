/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { 
  Stethoscope, 
  Users, 
  Calendar, 
  Video, 
  Activity, 
  Heart,
  FileText,
  Clock,
  ShieldCheck,
  Award
} from "lucide-react";

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string; // Used to look up Lucide icons dynamically
  details: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  service: string;
  rating: number;
  text: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface StatItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface AffiliationItem {
  id: string;
  name: string;
  role: string;
  year: string;
}

export const CLINIC_INFO = {
  name: "Verdant Integrative Medicine",
  tagline: "Patient-first medical care built on trust, clinical expertise, and modern convenience.",
  phone: "+1 (555) 234-5678",
  email: "care@verdantclinic.com",
  address: "742 Evergreen Terrace, Suite 100, Medical District",
  emergencyPhone: "+1 (555) 911-0100",
  hours: [
    { days: "Monday - Friday", time: "8:00 AM - 6:00 PM" },
    { days: "Saturday", time: "9:00 AM - 2:00 PM" },
    { days: "Sunday", time: "Closed (Emergency On-Call Only)" }
  ],
  googleMapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.2154562544254!2d-73.98784462343015!3d40.75797877138676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
};

export const CLINIC_STATS: StatItem[] = [
  { id: "exp", value: 15, suffix: "+", label: "Years Experience" },
  { id: "patients", value: 5000, suffix: "+", label: "Patients Treated" },
  { id: "rating", value: 4.9, suffix: "★", label: "Patient Rating" },
  { id: "specialist", value: 1, suffix: "", label: "Board Certified Specialist" }
];

export const DOCTOR_PROFILE = {
  name: "Dr. Evelyn Vance, MD",
  credentials: "MD, FACP (Board Certified Internist)",
  specialization: "Internal Medicine & Integrative Health",
  bio: "Dr. Evelyn Vance is a double-board-certified practitioner with over 15 years of clinical experience. She completed her residency at Johns Hopkins Hospital and has dedicated her career to patient-first, preventative medicine. Her philosophy balances rigorous, science-based clinical protocols with a warm, empathetic understanding of each patient's individual lifestyle and health goals.",
  education: [
    "Residency in Internal Medicine - Johns Hopkins Hospital",
    "Doctor of Medicine (MD) - Stanford University School of Medicine",
    "Bachelor of Science in Human Biology - Duke University"
  ],
  affiliations: [
    "American College of Physicians (FACP)",
    "American Board of Internal Medicine (ABIM)",
    "Institute for Functional Medicine (IFM)"
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: "general",
    title: "General Consultation",
    description: "Comprehensive health evaluations, routine physicals, preventative wellness guidance, and chronic disease management.",
    iconName: "Stethoscope",
    details: [
      "Annual preventative physicals",
      "Chronic condition management (hypertension, diabetes)",
      "Prescription management",
      "Lifestyle and wellness counseling"
    ]
  },
  {
    id: "telemedicine",
    title: "Telemedicine & Online Care",
    description: "Virtual check-ins and consultations from the comfort of your home. Secure, encrypted video appointments for your convenience.",
    iconName: "Video",
    details: [
      "Secure HD video consultations",
      "Digital prescription refills",
      "Follow-up symptom monitoring",
      "Lab result reviews"
    ]
  },
  {
    id: "diagnostic",
    title: "Diagnostic Testing",
    description: "On-site blood draws, rapid screening tests, metabolic panels, and coordination with advanced imaging centers.",
    iconName: "Activity",
    details: [
      "On-site phlebotomy & lab services",
      "Rapid strep, flu, and COVID testing",
      "ECG/EKG heart monitoring",
      "Advanced metabolic profiling"
    ]
  },
  {
    id: "preventative",
    title: "Preventative Cardiology",
    description: "Advanced cardiovascular screening, risk assessment, cholesterol management, and personalized heart health strategies.",
    iconName: "Heart",
    details: [
      "Atherosclerosis risk assessment",
      "Advanced lipid testing",
      "Blood pressure optimization",
      "Exercise and nutrition design"
    ]
  },
  {
    id: "followup",
    title: "Follow-up & Continuity",
    description: "Detailed, unhurried follow-up visits to track progress, adjust treatment plans, and ensure long-term clinical outcomes.",
    iconName: "Calendar",
    details: [
      "Comprehensive treatment review",
      "Symptom tracker evaluation",
      "Coordinated specialist referrals",
      "Goal setting and accountability"
    ]
  },
  {
    id: "integrative",
    title: "Integrative Wellness Plan",
    description: "Holistic care models bridging evidence-based medicine with nutrition, stress management, and sleep optimization.",
    iconName: "FileText",
    details: [
      "Nutritional analysis",
      "Stress resilience & mindfulness tips",
      "Sleep quality coaching",
      "Supplements & vitamins protocols"
    ]
  }
];

export const TRUST_SIGNALS = [
  {
    id: "board",
    iconName: "ShieldCheck",
    title: "Board Certified Care",
    description: "Certified by the American Board of Internal Medicine, maintaining the highest clinical standards."
  },
  {
    id: "hours",
    iconName: "Clock",
    title: "Unhurried Appointments",
    description: "We schedule longer consultations to ensure your questions are answered in detail, never rushed."
  },
  {
    id: "experience",
    iconName: "Award",
    title: "Elite Medical Training",
    description: "Trained at leading global institutions with a history of clinical excellence in complex case solving."
  }
];

export const INSURANCE_PROVIDERS = [
  { name: "Apex Health Care", id: "apex" },
  { name: "Blue Shield Alliance", id: "blue-shield" },
  { name: "CrossLife Insurance", id: "crosslife" },
  { name: "Evergreen Mutual", id: "evergreen" },
  { name: "Summit Health", id: "summit" },
  { name: "United Care Networks", id: "united" }
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "1",
    name: "Sarah M.",
    service: "General Consultation",
    rating: 5,
    text: "Dr. Vance is the first doctor who truly listened to my history. She took a full hour to understand my symptoms rather than rushing through. The treatment plan is actually working and I feel much better.",
    date: "2 months ago"
  },
  {
    id: "2",
    name: "Robert K.",
    service: "Telemedicine Visit",
    rating: 5,
    text: "The online portal and virtual visits are so smooth. I booked a follow-up over my lunch break, received my prescription refill instantly, and didn't have to spend half a day in traffic.",
    date: "1 month ago"
  },
  {
    id: "3",
    name: "Elena G.",
    service: "Integrative Wellness",
    rating: 5,
    text: "Her approach combining functional wellness protocols with standard internal medicine resolved chronic fatigue issues that other doctors dismissed for years. Absolute expert.",
    date: "3 weeks ago"
  },
  {
    id: "4",
    name: "Marcus P.",
    service: "Diagnostic Testing",
    rating: 5,
    text: "The clinic environment is incredibly calm and spotless. The staff were professional, gentle with the blood draw, and my results came with Dr. Vance's personal audio summary in 24 hours.",
    date: "3 months ago"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Do you accept new patients?",
    answer: "Yes, Dr. Vance is currently accepting new adult patients. You can request your initial consultation online through our scheduling tool, or by calling our desk directly."
  },
  {
    id: "faq-2",
    question: "Which insurance plans do you accept?",
    answer: "We accept most major PPO plans, including Blue Shield Alliance, Apex Health Care, CrossLife, and Evergreen Mutual. Please note that while we verify benefits as a courtesy, we highly recommend contacting your provider directly to confirm coverage."
  },
  {
    id: "faq-3",
    question: "How do virtual appointments (telemedicine) work?",
    answer: "After booking a telemedicine slot, you will receive a secure email link. When your appointment time starts, simply click the link on your mobile phone or computer to join. No application downloads are required."
  },
  {
    id: "faq-4",
    question: "What is your rescheduling and cancellation policy?",
    answer: "We require at least 24 hours' notice for cancellations or rescheduling. This allows us to offer the opening to another patient who may be waiting for care. Late cancellations may incur a standard fee."
  },
  {
    id: "faq-5",
    question: "How do I request prescription refills?",
    answer: "Existing patients can request refills by logging into their patient portal, sending an email request, or asking their pharmacy to send a digital renewal directly to our clinic."
  }
];
