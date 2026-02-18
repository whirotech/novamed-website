export interface Doctor {
  id: number;
  name: string;
  title: string;
  specialty: string;
  specialtyTag: 'cardiology' | 'oncology' | 'neurology' | 'orthopedics';
  photo: string;
  imageAlt: string;
  education: { institution: string; degree: string; year: string }[];
  experience: number;
  languages: string[];
  specialties: string[];
  bio: string;
  awards: string[];
  publications: number;
  rating: number;
  availability: { day: string; hours: string }[];
}

export interface Department {
  id: number;
  name: string;
  slug: string;
  icon: string;
  category: 'internal' | 'surgery' | 'diagnostics' | 'pediatrics' | 'emergency';
  description: string;
  services: string[];
  technologies: string[];
  monthlyProcedures: string;
  image: string;
}

export interface Testimonial {
  id: number;
  name: string;
  city: string;
  country: string;
  department: string;
  quote: string;
  rating: number;
  avatar: string;
}

export interface ServicePackage {
  id: number;
  name: string;
  tier: 'basic' | 'premium' | 'vip';
  priceTRY: number;
  priceUSD: number;
  features: string[];
  highlighted: boolean;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface AppointmentFormData {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  department: string;
  doctorPreference?: string;
  date: string;
  message?: string;
  kvkkConsent: boolean;
}
