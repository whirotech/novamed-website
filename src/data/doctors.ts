import { Doctor } from '../types';

export const doctors: Doctor[] = [
  {
    id: 1,
    name: "Prof. Dr. Mehmet Kaya",
    title: "Head of Cardiology",
    specialty: "Cardiology",
    specialtyTag: "cardiology",
    photo: "/images/doctor-mehmet.jpg",
    imageAlt: "Prof. Dr. Mehmet Kaya - Cardiologist",
    education: [
      { institution: "Istanbul University Faculty of Medicine", degree: "MD", year: "1995" },
      { institution: "Harvard Medical School", degree: "Interventional Cardiology Fellowship", year: "2000" }
    ],
    experience: 22,
    languages: ["Turkish", "English", "German"],
    specialties: ["Interventional Cardiology", "Catheter Ablation", "Heart Failure Management", "Coronary Angioplasty"],
    bio: "Prof. Dr. Mehmet Kaya is one of Turkey's most distinguished cardiologists with 22 years of clinical experience. Having completed his interventional cardiology fellowship at Harvard Medical School, Prof. Kaya has performed over 3,500 successful cardiac catheterisation procedures. A member of the European Society of Cardiology and author of 40+ peer-reviewed international publications, he approaches every patient with the belief that technology guides us, but compassion heals.",
    awards: ["Best Cardiologist Award — Turkish Cardiology Society 2022", "Excellence in Patient Care — NovaMed 2020"],
    publications: 42,
    rating: 4.9,
    availability: [
      { day: "Monday", hours: "09:00–17:00" },
      { day: "Wednesday", hours: "09:00–17:00" },
      { day: "Friday", hours: "09:00–17:00" }
    ]
  },
  {
    id: 2,
    name: "Assoc. Prof. Dr. Elif Yılmaz",
    title: "Medical Oncology Director",
    specialty: "Oncology",
    specialtyTag: "oncology",
    photo: "/images/doctor-elif.jpg",
    imageAlt: "Assoc. Prof. Dr. Elif Yılmaz - Oncologist",
    education: [
      { institution: "Hacettepe University Faculty of Medicine", degree: "MD", year: "1999" },
      { institution: "Memorial Sloan Kettering Cancer Center, New York", degree: "Clinical Oncology Fellowship", year: "2006" }
    ],
    experience: 16,
    languages: ["Turkish", "English", "French"],
    specialties: ["Breast Cancer", "Lung Cancer", "Targeted Therapy", "Immunotherapy", "Clinical Trials"],
    bio: "Assoc. Prof. Dr. Elif Yılmaz is one of Turkey's most respected female oncologists, having diagnosed and treated over 2,000 cancer patients across a 16-year career. She completed her clinical oncology fellowship at Memorial Sloan Kettering Cancer Center in New York and is internationally recognised for her work in immunotherapy and targeted cancer treatments. An active member of the Turkish Oncology Group, she brings evidence-based medicine and deep empathy to every patient she sees.",
    awards: ["Young Investigator Award — ESMO 2020", "Outstanding Research — Turkish Oncology Group 2022"],
    publications: 28,
    rating: 4.8,
    availability: [
      { day: "Tuesday", hours: "10:00–18:00" },
      { day: "Thursday", hours: "10:00–18:00" },
      { day: "Friday", hours: "10:00–18:00" }
    ]
  },
  {
    id: 3,
    name: "Op. Dr. Tarık Demir",
    title: "Orthopaedics & Traumatology Specialist",
    specialty: "Orthopedics",
    specialtyTag: "orthopedics",
    photo: "/images/doctor-tarik.jpg",
    imageAlt: "Op. Dr. Tarık Demir - Orthopaedic Surgeon",
    education: [
      { institution: "Ankara University Faculty of Medicine", degree: "MD", year: "1997" },
      { institution: "Charité – Universitätsmedizin Berlin", degree: "Orthopaedic Surgery Specialisation", year: "2003" }
    ],
    experience: 18,
    languages: ["Turkish", "English", "German"],
    specialties: ["Knee & Hip Replacement", "Arthroscopic Surgery", "Spine Surgery", "Sports Injuries", "Robotic Joint Replacement"],
    bio: "Op. Dr. Tarık Demir trained in advanced surgical techniques at the Charité – Universitätsmedizin Berlin and brought that expertise back to Istanbul. Over an 18-year career he has performed more than 4,200 orthopaedic procedures and is a pioneer in robotic knee and hip replacement surgery in Turkey. He serves as the consulting orthopaedic surgeon for Galatasaray Sports Club and sits on the board of the Turkish Orthopaedics and Traumatology Association.",
    awards: ["Orthopaedic Surgeon of the Year — Turkey Health Awards 2023", "Innovation in Robotic Surgery — TürkOrtop 2021"],
    publications: 19,
    rating: 4.9,
    availability: [
      { day: "Monday", hours: "08:00–16:00" },
      { day: "Tuesday", hours: "08:00–16:00" },
      { day: "Friday", hours: "08:00–16:00" }
    ]
  },
  {
    id: 4,
    name: "Specialist Dr. Selin Aydın",
    title: "Neurology & Headache Centre Lead",
    specialty: "Neurology",
    specialtyTag: "neurology",
    photo: "/images/doctor-selin.jpg",
    imageAlt: "Dr. Selin Aydın - Neurologist",
    education: [
      { institution: "Istanbul Faculty of Medicine", degree: "MD", year: "2003" },
      { institution: "Universitätsklinikum Hamburg-Eppendorf", degree: "Post-specialisation Neurology Training", year: "2009" }
    ],
    experience: 12,
    languages: ["Turkish", "English"],
    specialties: ["Migraine & Headache Disorders", "Epilepsy Management", "Multiple Sclerosis", "Parkinson's Disease", "Botulinum Toxin Therapy"],
    bio: "Dr. Selin Aydın has spent her 12-year neurology career specialising in chronic migraine and headache disorders, becoming one of Turkey's leading experts in the field. After completing advanced training at Universitätsklinikum Hamburg-Eppendorf, she joined NovaMed and founded Turkey's first private Headache Centre. Her holistic approach combines pharmacotherapy with neuromodulation and lifestyle intervention for lasting patient outcomes.",
    awards: ["Patient Satisfaction No. 1 — NovaMed 2022 & 2023", "Best Headache Specialist — Turkish Neurology Society 2021"],
    publications: 15,
    rating: 4.8,
    availability: [
      { day: "Wednesday", hours: "09:00–15:00" },
      { day: "Thursday", hours: "09:00–15:00" },
      { day: "Saturday", hours: "09:00–15:00" }
    ]
  }
];
