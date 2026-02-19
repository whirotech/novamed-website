import { ServicePackage, FAQ } from '../types';

export const servicePackages: ServicePackage[] = [
  {
    id: 1,
    name: "Standard Check-up",
    tier: "basic",
    priceTRY: 4500,
    priceUSD: 150,
    features: [
      "Internal Medicine Consultation",
      "Complete Blood Count (CBC)",
      "Blood Sugar & Cholesterol Panel",
      "Chest X-Ray",
      "Abdominal Ultrasound",
      "ECG"
    ],
    highlighted: false
  },
  {
    id: 2,
    name: "Executive Health",
    tier: "premium",
    priceTRY: 12000,
    priceUSD: 400,
    features: [
      "All Standard Features",
      "Cardiology Consultation & Stress Test",
      "Urology/Gynecology Consultation",
      "Thyroid & Liver Function Tests",
      "Vitamin & Mineral Panel",
      "Bone Density Scan"
    ],
    highlighted: true
  },
  {
    id: 3,
    name: "VIP Comprehensive",
    tier: "vip",
    priceTRY: 25000,
    priceUSD: 850,
    features: [
      "All Executive Features",
      "Whole Body MRI",
      "Cardiac CT Angiography",
      "Cancer Marker Screening",
      "Nutritional Counseling",
      "Private VIP Suite & Concierge"
    ],
    highlighted: false
  }
];

export const faqs: FAQ[] = [
  {
    id: 1,
    question: "How can I book an appointment?",
    answer: "You can book an appointment through our website's online form, via WhatsApp, or by calling our toll-free number +1 682-462-3774. Our international patients can also reach us at +1 682-462-3774."
  },
  {
    id: 2,
    question: "Do you accept international health insurance?",
    answer: "Yes, NovaMed Istanbul Hospital works with most major international insurance providers including Allianz Care, Bupa Global, Cigna, and Aetna. Please contact our international patient department for pre-authorisation."
  },
  {
    id: 3,
    question: "Is there a translation service available?",
    answer: "Absolutely. We provide free translation services in English, Arabic, Russian, German, and French to ensure clear communication between our patients and medical staff."
  },
  {
    id: 4,
    question: "Where is the hospital located?",
    answer: "We are located in the heart of Istanbul's business district, in the Astoria Tower B (Floor 14) on Büyükdere Caddesi, Şişli. We are easily accessible by metro (Gayrettepe station)."
  }
];
