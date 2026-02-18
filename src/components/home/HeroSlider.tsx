import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    title: "Advanced Medical Technology",
    subtitle: "Experience world-class healthcare with our state-of-the-art diagnostic and surgical systems.",
    image: "https://picsum.photos/seed/hospital-tech/1920/1080",
    cta: "Our Technology",
    link: "/about"
  },
  {
    id: 2,
    title: "Expert Medical Team",
    subtitle: "Our board-certified specialists are dedicated to providing compassionate, patient-centered care.",
    image: "https://picsum.photos/seed/hospital-team/1920/1080",
    cta: "Find a Doctor",
    link: "/doctors"
  },
  {
    id: 3,
    title: "International Patient Care",
    subtitle: "Providing seamless medical journeys for patients from over 40 countries around the globe.",
    image: "https://picsum.photos/seed/hospital-intl/1920/1080",
    cta: "Contact Us",
    link: "/contact"
  }
];

export default function HeroSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, duration: 30 });

  const scrollPrev = React.useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = React.useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  return (
    <section className="relative h-[85vh] overflow-hidden">
      <div className="overflow-hidden h-full" ref={emblaRef}>
        <div className="flex h-full">
          {slides.map((slide) => (
            <div key={slide.id} className="relative flex-[0_0_100%] h-full">
              <img 
                src={slide.image} 
                alt={slide.title} 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/40 to-transparent" />
              
              <div className="container-custom relative h-full flex items-center">
                <div className="max-w-2xl">
                  <motion.span 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="inline-block text-teal font-bold uppercase tracking-[0.3em] mb-4"
                  >
                    Welcome to NovaMed
                  </motion.span>
                  <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-5xl md:text-7xl font-serif font-bold text-white mb-6 leading-tight"
                  >
                    {slide.title}
                  </motion.h1>
                  <motion.p 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-xl text-neutral-light/80 mb-10 leading-relaxed"
                  >
                    {slide.subtitle}
                  </motion.p>
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4"
                  >
                    <Link to="/contact" className="btn-primary flex items-center justify-center">
                      Book Appointment <ArrowRight size={18} className="ml-2" />
                    </Link>
                    <Link to={slide.link} className="btn-outline border-white text-white hover:bg-white hover:text-navy flex items-center justify-center">
                      {slide.cta}
                    </Link>
                  </motion.div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Controls */}
      <button 
        onClick={scrollPrev}
        className="absolute left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-teal hover:border-teal transition-all z-10 hidden md:flex"
      >
        <ChevronLeft size={24} />
      </button>
      <button 
        onClick={scrollNext}
        className="absolute right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-teal hover:border-teal transition-all z-10 hidden md:flex"
      >
        <ChevronRight size={24} />
      </button>

      {/* Stats Overlay */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/10 backdrop-blur-md border-t border-white/10 py-8 hidden lg:block">
        <div className="container-custom grid grid-cols-4 gap-8">
          {[
            { label: 'Specialist Doctors', value: '150+' },
            { label: 'Medical Departments', value: '25+' },
            { label: 'Annual Patients', value: '50k+' },
            { label: 'Success Rate', value: '99.2%' },
          ].map((stat, idx) => (
            <div key={idx} className="text-center border-r border-white/10 last:border-0">
              <div className="text-2xl font-serif font-bold text-white mb-1">{stat.value}</div>
              <div className="text-[10px] font-bold text-teal uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
