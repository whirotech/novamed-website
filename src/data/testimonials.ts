import { Testimonial } from '../types';

export const testimonials: Testimonial[] = [
  { id:1, name:"Ahmet Yıldırım", city:"Istanbul", country:"Turkey",
    department:"Cardiology",
    quote:"I had my heart surgery at NovaMed. The expertise and care of Prof. Dr. Kaya and his team was truly exceptional. I am now living a healthy and happy life. Thank you NovaMed!",
    rating:5, avatar:"https://picsum.photos/seed/patient-ahmet/80/80" },
  { id:2, name:"Fatma Şahin", city:"Ankara", country:"Turkey",
    department:"Oncology",
    quote:"When I received my cancer diagnosis, I was terrified. But the oncology team at NovaMed supported me both medically and emotionally. Today I have beaten the disease and found my love of life again.",
    rating:5, avatar:"https://picsum.photos/seed/patient-fatma/80/80" },
  { id:3, name:"Marcus Hoffmann", city:"Frankfurt", country:"Germany",
    department:"Orthopedics",
    quote:"I travelled from Germany for a robotic knee replacement. The facility is world-class and the price was much more reasonable than in the EU. Dr. Demir is a true professional.",
    rating:5, avatar:"https://picsum.photos/seed/patient-marcus/80/80" },
  { id:4, name:"Sarah Johnson", city:"London", country:"UK",
    department:"Ophthalmology",
    quote:"The LASIK procedure was quick and painless. I can see perfectly now without glasses. The international patient coordinators made everything so easy.",
    rating:5, avatar:"https://picsum.photos/seed/patient-sarah/80/80" }
];
