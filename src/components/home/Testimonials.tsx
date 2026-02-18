import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { testimonials } from '../../data/testimonials';
import { scrollRevealVariants } from '../../hooks/useScrollReveal';

export default function Testimonials() {
  const [emblaRef] = useEmblaCarousel({ loop: true });

  return (
    <section className="py-24 bg-navy text-white overflow-hidden">
      <div className="container-custom">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span 
            variants={scrollRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-teal font-bold uppercase tracking-[0.3em] mb-4 block"
          >
            Patient Stories
          </motion.span>
          <motion.h2 
            variants={scrollRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold mb-6"
          >
            Trusted by Thousands Worldwide
          </motion.h2>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((t) => (
              <div key={t.id} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] px-4">
                <div className="bg-white/5 border border-white/10 p-8 rounded-3xl h-full flex flex-col">
                  <div className="flex items-center mb-6">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={14} fill={i < t.rating ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="ml-auto text-teal font-bold text-xs uppercase tracking-widest">{t.department}</span>
                  </div>
                  <Quote className="text-teal mb-6 opacity-50" size={32} />
                  <p className="text-neutral-light/80 italic leading-relaxed mb-8 flex-grow">
                    "{t.quote}"
                  </p>
                  <div className="flex items-center">
                    <img 
                      src={t.avatar} 
                      alt={t.name} 
                      className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-teal/30"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-serif font-bold text-white">{t.name}</h4>
                      <p className="text-xs text-neutral-light/40">{t.city}, {t.country}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
